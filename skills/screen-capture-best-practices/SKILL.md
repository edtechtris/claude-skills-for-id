---
name: screen-capture-best-practices
description: "Make software screen captures (training videos, demos, walkthroughs) by working the software and building the video: setup questions, sample, adjustments, full capture."
---

# Screen Capture Best Practices

A guide for making software screen captures: training videos, demos, walkthroughs and short loops. Follow the workflow below: a few questions first, then a short sample, then adjustments, then the full capture.

---

## How the capture works

The assistant works the software itself, one step at a time, and takes a screenshot after each step. It then builds the video from those screenshots, adding cursor movement, clicks, typing and pauses.

The cursor is always added afterward. Clicks made through a browser don't move the real mouse, so a live recording wouldn't show a cursor moving.

**What it can control**
- **Browser-based tools:** through a browser Claude can drive, such as the browser built into the Claude desktop app or Chrome with the Claude extension.
- **Desktop apps:** through computer use on the user's computer. The user approves each app before the assistant can use it. Computer use can't click inside browsers, so web tools always go through a browser.

**Limits**
- **Sign-ins:** The assistant can't type passwords. The user signs in before capture starts.
- **Sharpness depends on window size:** Screenshots are only as big as the visible window. A small or zoomed window gives small frames, and small frames go soft when played full screen.
- **Still frames:** App animations, such as menus sliding open or loading spinners, may look jumpy or be missing.
- **Pop-ups:** For desktop apps, the capture is of the real desktop. Notifications that appear over the app can end up in a frame.
- **Speed:** Each step needs a screenshot, so capture is slower than recording live.
- **Not supported:** Phone apps (unless one runs on the computer), headsets, and anything behind a CAPTCHA.

---

## Workflow

1. **Ask setup questions first** (Section 1). Ask in short rounds, no more than 3–4 questions at a time. Skip anything the user has already answered.
2. **Get the steps.** Don't start capturing without a script or step list. If the user gives only source content, draft the step list from it and get approval first.
3. **Check the frame size.** Take one screenshot and confirm its size before capturing anything (Section 6).
4. **Make a short sample** (10–20 seconds) with one cursor move, one click and some typing.
5. **Ask for adjustments** using the checklist in Section 8.
6. **Capture the full sequence** only after the user approves the sample.
7. **Check the output** (Section 9) before delivering it.

Use the defaults in this guide unless the user says otherwise, and say which defaults you used.

---

## 1. Setup questions

**Round 1: What are we capturing?**
- What software, and what task should the capture show?
- Please share the script or step list to follow, and any source content: procedures, job aids, screenshots of each screen, and the sample data to enter. The assistant needs exact steps to capture accurately.
- Is it browser-based or a desktop app? Does it need a sign-in? (The user signs in before capture.)

**Round 2: The screen**
- What size should the final video be? (Default: 1920×1080, 16:9.)
- Is the browser or app window maximized, with zoom at 100%?
- Full window, or a set region?

**Round 3: Look**
- Raw look (plain cuts, like a real recording) or polished (transitions, highlights, zooms)?
- Should the cursor be drawn into the video, or kept editable for later? (See Section 5.)
- Typing: should text appear as if typed (the default) or all at once? Any preferred typing speed?
- Do you need blur on this project to hide any personally identifiable information?

**Round 4: Output**
- Is there a voiceover the timing must match?
- Where will the footage end up: a course, a video editor, a web page, a document, social media?
- What file format, and which editing tool and version, if any?

## 2. Setup checklist

For all software:

- Sign in before capture starts.
- Maximize the window and set zoom to 100%. Keep both the same for every clip.
- Use a demo or test account with sample data, unless the user says real data is fine.
- Use the same theme (light or dark) for every clip.
- Check that saved entries or autofill suggestions in the app won't show in fields.

For desktop apps, also:

- Turn on Do Not Disturb and close apps that pop up.
- Approve the app when the assistant asks for access.

**If someone records a live screen themselves instead,** they should also hide bookmarks bars and browser extensions.

## 3. Pacing and mouse movement

Viewers need time to take in each screen. Their eyes follow the cursor, so make it easy to follow.

- **Hold on each new screen** for about 1.5–2.5 seconds before the cursor moves.
- **Move directly.** Go straight to the target with a smooth ease-in and ease-out. No wandering, circling or "talking" with the cursor.
- **Pause before clicking.** Rest on the target for about half a second to a second before the click.
- **Pause after clicking.** Hold still until the screen finishes changing, about half a second to a second.
- **Hold longer between sections,** about 2–3 seconds.
- **Park the cursor** out of the way when the narration is explaining and nothing needs clicking.
- **Scroll in steps.** Scroll slowly, then pause so the viewer can find their place.
- **Match the voiceover.** The action happens as the narration names it, or just after. Never before.

These timings are starting points. Adjust them after the sample.

## 4. Typing

By default, typed text appears one character at a time, as if someone is typing. Text that suddenly fills a box looks fake, and it's hard to follow.

- **Default speed:** about 0.07–0.17 seconds per character, varied a little so it looks natural.
- **Small pauses** at some spaces between words.
- **A blinking text cursor** in the field while typing, and for about a second after.
- **Match the field:** the text cursor's height and the font should match the app's text.
- **Ask first** if the user might prefer text to appear all at once, such as for long codes or addresses the viewer doesn't need to watch.

## 5. Cursor, highlight and animation options

Offer the user a short menu:

| Option | Choices |
|---|---|
| Cursor size | Standard, or enlarged (about 1.5–2×) for small screens and mobile viewers |
| Highlight | None, soft colored halo, or spotlight (dims the rest of the screen) |
| Click effect | None, ripple, ring, or click sound |
| Zoom and pan | None, or zoom in on small fields and menus |
| Transitions | None (raw look), or short crossfades between screens |
| Callouts | Step numbers, labels or arrows |

**Drawn in or editable?** Ask this early, because it changes how the video is built.

- **Drawn into the video:** simplest, and works anywhere. The cursor can't be resized or restyled later.
- **Editable:** build the video without a cursor and keep the cursor path and clicks as separate data. That data can go into the user's editor so they can add highlights and click effects there. This needs testing in the user's editor and version before the full build.

## 6. Quality

- **Check the frame size first.** Before capturing, take one screenshot and check its size. If it's much smaller than the final video size, fix the window or zoom before going on. Frames that are too small can't be made sharp later.
- **Avoid upscaling.** If it can't be avoided, check text sharpness at full size and tell the user.
- **Keep every clip the same size,** so they cut together without jumps.
- **Frame rate:** 30 fps is standard.
- **Export at high quality.** Small text on screen blurs when a video is compressed too much. Keep a high-quality master file and make smaller copies from it if needed.
- **Use PNG for still screenshots,** not JPG.

**If the frames can't be made big enough,** say so before building. The user may get a sharper result by recording the same steps themselves at full resolution.

## 7. File formats and tools

**Ask:** Which editor will you use, and which version? Mac or Windows? Where will the final file be played or posted?

| Use | Recommended format |
|---|---|
| Editing later | High-quality MP4 (H.264) master |
| Course or web playback | MP4 (H.264 video, AAC audio) |
| Short loop in a document, email or post | MP4 or WebM loop for quality; GIF only when nothing else is supported (keep it short) |
| Step-by-step screenshots | PNG |
| Overlays with transparency | WebM (VP9) or ProRes 4444 |

**Tools to consider:**
- Editors with cursor effects: Camtasia (Windows and Mac), ScreenFlow (Mac). For editable Camtasia cursor data, see the `camtasia-trec-rebuild` skill.
- Free recording: OBS Studio.
- Encoding and conversion: FFmpeg.

## 8. Sample capture and adjustments

After the sample, ask the user to check:

- **Pacing:** Enough time on each screen? Cursor too fast or too slow?
- **Pauses:** Long enough before and after each click?
- **Typing:** Speed right? Does it look natural?
- **Cursor:** Right size? Highlight and click effects visible enough, or too much?
- **Sharpness:** Is text crisp at full size?
- **Timing:** Do actions line up with the voiceover?
- **File:** Does it open and play in your editor or platform? Is the size acceptable?

Make the changes, then confirm before the full capture.

## 9. Final check before delivery

- Watch the whole capture once at full size.
- Check still frames at each click and each typed field.
- Confirm each click lands on its target and typed text matches the script.
- Check for stray pop-ups, and that any information meant to be blurred is blurred.
- Confirm size, frame rate and format match what was agreed.
- Tell the user anything not yet tested, such as how the file behaves in their editor.