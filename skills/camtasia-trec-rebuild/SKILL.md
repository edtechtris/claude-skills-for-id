---
name: camtasia-trec-rebuild
description: "Turn rendered screen footage plus a cursor path into a Camtasia .trec file with real, editable cursor and click data, so Camtasia cursor effects can be applied."
---

# Rebuilding a Camtasia TREC from rendered footage

Use this when screen footage was built from screenshots (for example with the `screen-capture-best-practices` skill) and the user wants to apply Camtasia's own cursor effects to it.

Tested in Camtasia 2023 (project format 2023.4.10) on Windows. Not tested in Camtasia 2024 or on Mac.

Result: a .trec that drops onto the timeline, plays, and takes Camtasia cursor effects (highlight, size, click effects). The cursor is Camtasia cursor data, not pixels in the video.

## Always tell the user
- It is a **rebuilt, unsupported file**. A Camtasia update could break it.
- Test any new Camtasia version with a short file before a full build.

## What you need
- **A template TREC**: a short real recording made with the user's own Camtasia. The build copies its header boxes, track structure and unknown data blocks, so it must be present.
- **Footage with no cursor**, plus a cursor log. The renderer that makes the footage must:
  - skip drawing the cursor
  - write one `[x, y, pressed]` entry per frame to `cursor_log.json`, in video pixels
  - encode H.264 at a constant 30 fps with no B-frames: `-bf 0 -g 30 -keyint_min 30 -sc_threshold 0`
- **`scripts/build_trec.py`**: puts template + video + cursor log into the TREC.
  Usage: `python3 build_trec.py <template.trec> <video.mp4> <cursor_log.json> <out.trec>`

## Process
1. **Get the files into the workspace.** If they are on the user's computer, copy the template and only the frames needed. Write results back the same way.
2. **Render the screen with no cursor.** Limit the shots for a test. Width and height must be **even**, because H.264 4:2:0 can't do odd sizes. Keep 30 fps constant frame rate.
3. **Set the values at the top of `build_trec.py`.** `W,H` = video size. `OX,OY` = the template's capture origin (read it from the template's `2b7b6af6` block). `MON_*` = the middle rectangle in the template's `2b7b6af7` block. The script ships with the values from the tested build; they will be different for another template. `head = orig[:160]` also assumes the tested layout, so check it with a different template.
4. **Build the TREC**, then verify before handing it over:
   - ffprobe shows h264, the expected size and frame count, and no B-frames. `ffmpeg -i out.trec -f null -` decodes clean.
   - Re-parse the TSCM block from the output. At each click-down time, grab the video frame and mark the cursor position. It must sit on the click target.
5. **Test small first** (2–3 shots, about 20 s). The user checks it in Camtasia before any full render.
6. **Pass check in Camtasia**: it drops onto the timeline, cursor effects and highlight/size apply, click effects land on the targets, and the screen is sharp at 100%.

## TREC format (what was decoded)
The container is an ISO/MP4 file laid out as `ftyp(24) free(136) mdat moov free(136) TSCR(80) TSCM`. It has one video track and no audio.
- Native video is TSCC2 (TechSmith lossless). Nothing available can encode it. **H.264 High 4:2:0 works**, as long as the file mirrors the template's structure.
- `TSCR` holds the writer string "Camtasia Studio 9.0.0 Win". Copy it unchanged.
- `TSCM` holds the cursor data. Each box is a 64-bit box (`size=1` + 8-byte largesize) holding `DATA` boxes. Each DATA box = GUID (16 bytes, `2b7b6aXX-7a1f-11e2-83d0-0017f200be7f`) + uint32 version + uint32 record size + records. All values are little-endian. Times are double seconds from video start; recordings include negative times for the countdown. Positions are **desktop pixels**, so video pixel = desktop − capture origin.
  - `af6`: capture rectangle `(t, x, y, w, h)`.
  - `af2`: cursor positions, 16-byte records `(double t, int32 x, int32 y)`.
  - `af0`: mouse buttons, 12-byte records `(double t, int32 type)`, where 1 = down and 2 = up. Clicks get no position of their own; Camtasia takes the cursor position at that time.
  - `af1` (version 2): cursor images. Each record is `uint32 len` + `(double t, uint32 id, ...)`. A new shape stores a 32×32 PNG; later records refer back to an id. The build keeps only the template's arrow record, at t=0.
  - `af3`: `(t, 1.0)`, probably a scale. Its time is set to 0.
  - `af7`: three rectangles `(t, x, y, w, h)`. The middle one looks like the monitor bounds; it's widened to fit the capture area.
  - `af5` (keystrokes, empty), `aef`, `a00`, `afa`, `af8`, `af9`: meaning unknown. Copied unchanged.
- The `.tscproj` doesn't store the cursor path. Camtasia reads it from the TREC.

## Gotchas found the hard way
- **A TREC that silently won't drop onto the timeline** (no error) means the structure is off. ffmpeg's own MP4 layout, B-frames, ctts/edit lists and mismatched sizes all broke it. Fix it by rebuilding inside the template's own moov: replace only stsd/stts/stsz/stsc/co64/stss; patch the mvhd/tkhd/mdhd durations and the tkhd width/height (16.16 format). Use one sample per chunk, and put mdat at offset 160 after ftyp+free.
- When re-encoding a real TREC, ffmpeg skips TSCC2's 1-byte "no change" frames, which shortens the video. Use `-fps_mode cfr` plus `tpad=stop_mode=clone` and `-frames:v N`.
- Every height value must agree: video, avc1 entry, tkhd and the af6 capture rectangle.
- The icons on a TREC clip in the Camtasia timeline mark **cursor-shape changes, not clicks**. Arrow-only builds show none. That's expected.
- If shape changes are wanted (a hand over links), add `af1` reference records, copying the template's record format exactly.
- When diagnosing, build a **control**: the template's own TSCC2 video put through the same rebuild code. If the control works and the new file doesn't, the cause is the video, not the rebuild.

## Fallback if a future Camtasia version rejects it
Deliver footage with no cursor plus a separate transparent cursor layer. Camtasia's own cursor effects won't apply to that layer. Confirm which transparent formats the installed version imports.
