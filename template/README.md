# Style template: white set, pixel type, lime HUD

This template makes reels in the style of the reference reel (see ../reference/style_card.md).

## Make a new video
1. Put your clip in `public/` (for example `public/raw.mp4`). Film against a white or light wall:
   the clip is multiplied onto the white set, so the wall disappears. If you have a transparent
   cut-out (WebM with alpha), set `speaker.foreground` to get the drop-shadow look.
2. Copy `src/demo-script.ts` and write your beats. Each beat (seconds on the output timeline) can have:
   - `tag`: the lime pill
   - `lead`: the grey lead-in line
   - `keyword`: the big scrambling pixel word
   - `sub`: a grey line under the keyword
   - `ghost`: the huge faded word behind you
   - `circle`: draws the lime ellipse around the keyword
   - `progress`: the block progress bar
   - `card`: the app window (kinds `app`, `list` or `timeline`)
3. Preview with `npx remotion studio`, then render:

   `npx remotion render StyleReel out/video.mp4 --props=my-script.json`

   In this cloud container, add `--browser-executable=/opt/pw-browsers/chromium`.

Optional: `beatSfx` (a tick on every beat) and `music` (a bed), both as files in `public/`.
Fonts: Geist Pixel, Geist Mono and Geist (SIL OFL, from Google Fonts).
