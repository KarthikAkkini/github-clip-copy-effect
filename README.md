# github-clip-copy-effect

A reusable Remotion template for 9:16 talking-head reels in a "white set, pixel type, lime HUD" style:
- scrambling pixel keywords with a grey lead-in line
- lime label pills and hand-drawn circles
- huge faded words behind the speaker
- block progress bars and app-window cards that slide up
- camera-viewfinder corners with a timecode
- a "follow" end card

The style was measured from a reference reel. The reference footage itself is not stored here.

## What's here
- `template/` is the Remotion project. Each video is a script of timed beats; see `template/README.md`
  and `template/src/demo-script.ts`.
- `reference/style_card.md` describes the style: what was measured and seen, what the template
  copies, and what still needs manual work.
- `reference/report.md` and `reference/style_dna.json` hold the measured numbers (pacing, colour,
  loudness) from the copy-effect analysis.

## Quick start
```bash
cd template
npm install
npx remotion studio
```

Render a video with your own script:
```bash
npx remotion render StyleReel out/video.mp4 --props=my-script.json
```

Put your clip in `template/public/` and set `speaker.src` in the script. Film against a white or
light wall, or supply a transparent cut-out as `speaker.foreground`.

Fonts: Geist Pixel, Geist Mono and Geist (SIL OFL, loaded from Google Fonts).
