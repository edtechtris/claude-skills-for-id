"""Build a Camtasia .trec from a template recording, an H.264 video and a cursor log.

Usage: python3 build_trec.py <template.trec> <video.mp4> <cursor_log.json> <out.trec>

cursor_log.json: one [x, y, pressed] entry per video frame, in video pixels.
pressed is true while the mouse button is down.

Tested with Camtasia 2023 (project format 2023.4.10) on Windows. Unsupported:
a Camtasia update could break it. See SKILL.md before changing anything.
"""
import struct,json,sys

# ---- Values from the tested build. Change them for your video and template (SKILL.md, step 3) ----
FPS=30
W,H=1920,1308            # video size in pixels; both must be even
OX,OY=1820,103           # template capture origin, from its 2b7b6af6 block
MON_X,MON_Y=1818,0       # template monitor rectangle origin, from the middle 2b7b6af7 record
MON_W,MON_H=1630,1388    # template monitor rectangle size, from the same record
# -----------------------------------------------------------------------

ORIG,VID,LOGF,OUT=sys.argv[1:5]
orig=open(ORIG,'rb').read(); vid=open(VID,'rb').read(); LOG=json.load(open(LOGF))
N=len(LOG)
def boxes(d,s,e):
    p=s; out=[]
    while p<e:
        sz,t=struct.unpack('>I4s',d[p:p+8]); h=8
        if sz==1: sz=struct.unpack('>Q',d[p+8:p+16])[0]; h=16
        out.append((t,p,p+h,p+sz)); p+=sz
    return out
def find(d,path,s=0,e=None):
    e=len(d) if e is None else e
    for t,p,b,q in boxes(d,s,e):
        if t==path[0]: return (t,p,b,q) if len(path)==1 else find(d,path[1:],b,q)
def box(t,pl): return struct.pack('>I4s',8+len(pl),t)+pl
def box64(t,pl): return struct.pack('>I4sQ',1,t,16+len(pl))+pl
# ---- samples from rendered H.264
st=find(vid,[b'moov',b'trak',b'mdia',b'minf',b'stbl']); g=lambda n: find(vid,[n],st[2],st[3])
def body(x): return vid[x[2]:x[3]]
sz=body(g(b'stsz')); n=struct.unpack('>I',sz[8:12])[0]; sizes=struct.unpack(f'>{n}I',sz[12:12+4*n])
sc=body(g(b'stsc')); m=struct.unpack('>I',sc[4:8])[0]; stsc=[struct.unpack('>III',sc[8+12*i:20+12*i]) for i in range(m)]
co=g(b'co64') or g(b'stco'); cd=body(co); k=struct.unpack('>I',cd[4:8])[0]
offs=struct.unpack(f'>{k}Q' if co[0]==b'co64' else f'>{k}I',cd[8:])
S=[]; si=0
for ci,off in enumerate(offs):
    per=[r[1] for r in stsc if r[0]<=ci+1][-1]
    for _ in range(per): S.append(vid[off:off+sizes[si]]); off+=sizes[si]; si+=1
assert len(S)==N,(len(S),N)
ss=body(g(b'stss')); j=struct.unpack('>I',ss[4:8])[0]; sync=struct.unpack(f'>{j}I',ss[8:8+4*j])
stsd=body(g(b'stsd'))
# ---- moov from original, tables + durations + dims replaced
head=orig[:160]; mp=b''.join(S); mdat=struct.pack('>I4sQ',1,b'mdat',16+len(mp))+mp
o=176; co=[]
for s in S: co.append(o); o+=len(s)
stbl=box(b'stbl',box(b'stsd',stsd)+box(b'stts',struct.pack('>IIII',0,1,N,1))
   +box(b'stsz',struct.pack('>III',0,0,N)+b''.join(struct.pack('>I',len(s)) for s in S))
   +box(b'stsc',struct.pack('>IIIII',0,1,1,1,1))
   +box(b'co64',struct.pack('>II',0,N)+b''.join(struct.pack('>Q',x) for x in co))
   +box(b'stss',struct.pack('>II',0,len(sync))+b''.join(struct.pack('>I',x) for x in sync)))
mv=find(orig,[b'moov'])
def rb(s,e):
    out=b''
    for t,p,b,q in boxes(orig,s,e):
        if t==b'stbl': out+=stbl
        elif t in (b'trak',b'mdia',b'minf'): out+=box(t,rb(b,q))
        else: out+=orig[p:q]
    return out
moov=bytearray(box(b'moov',rb(mv[2],mv[3])))
def patch_dur(tag,val):   # version-1 mvhd/mdhd: vf4 c8 m8 ts4 dur8 ; tkhd v1: vf4 c8 m8 id4 res4 dur8
    i=moov.find(tag)+4; assert moov[i]==1
    off=i+4+8+8+4 if tag!=b'tkhd' else i+4+8+8+4+4
    ts=struct.unpack_from('>I',moov,i+4+16)[0] if tag!=b'tkhd' else None
    struct.pack_into('>Q',moov,off,val(ts)); return ts
mts=patch_dur(b'mvhd',lambda ts: round(N/FPS*ts))
patch_dur(b'tkhd',lambda ts: round(N/FPS*mts))
patch_dur(b'mdhd',lambda ts: round(N/FPS*ts))
i=moov.find(b'tkhd')+4; hh=i+4+8+8+4+4+8+8+2+2+2+2+36
struct.pack_into('>II',moov,hh,W<<16,H<<16)
a=moov.find(b'avc1'); assert struct.unpack_from('>HH',moov,a+4+24)==(W,H)
# ---- TSCM rebuilt
ot=find(orig,[b'TSCM']); D={}
for t,pp,b,q in boxes(orig,ot[2],ot[3]):
    gid=orig[b:b+16]; ver,rs=struct.unpack('<II',orig[b+16:b+24]); D[gid[:4].hex()]=(gid,ver,rs,orig[b+24:q])
def data(key,bodyb):
    gid,ver,rs,_=D[key]; return box64(b'DATA',gid+struct.pack('<II',ver,rs)+bodyb)
order=[k for k in D]
dur=N/FPS; new={}
new['2b7b6af6']=struct.pack('<diiii',0.0,OX,OY,W,H)
new['2b7b6af2']=b''.join(struct.pack('<dii',i/FPS,OX+int(round(x)),OY+int(round(y))) for i,(x,y,_) in enumerate(LOG))
clk=b''
for i in range(1,N):
    if LOG[i][2] and not LOG[i-1][2]: clk+=struct.pack('<di',i/FPS,1)
    if LOG[i-1][2] and not LOG[i][2]: clk+=struct.pack('<di',i/FPS,2)
new['2b7b6af0']=clk
oc=D['2b7b6af1'][3]; L=struct.unpack('<I',oc[:4])[0]; arrow=bytearray(oc[:4+L])
struct.pack_into('<d',arrow,4,0.0); new['2b7b6af1']=bytes(arrow)
r7=D['2b7b6af7'][3]; recs=[list(struct.unpack('<diiii',r7[i:i+24])) for i in range(0,len(r7),24)]
recs[1][1:]=[MON_X,MON_Y,max(MON_W,OX+W-MON_X),max(MON_H,OY+H)]; recs[-1][0]=dur-1/FPS
new['2b7b6af7']=b''.join(struct.pack('<diiii',*r) for r in recs)
af3=bytearray(D['2b7b6af3'][3]); struct.pack_into('<d',af3,0,0.0); new['2b7b6af3']=bytes(af3)
tscm=box64(b'TSCM',b''.join(data(k,new.get(k,D[k][3])) for k in order))
tail_pre=orig[find(orig,[b'moov'])[3]:ot[1]]      # free + TSCR, unchanged
open(OUT,'wb').write(head+mdat+bytes(moov)+tail_pre+tscm)
print('frames',N,'dur',round(dur,2),'clicks',len(clk)//12,'pos',N)
