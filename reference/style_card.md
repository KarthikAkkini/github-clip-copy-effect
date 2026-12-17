# Style card: Instagram reel DgCsyL1KOg2 ("AI video editor workflow")

**In one line:** 9:16 talking head cut out onto a clean white set. Glitchy monospace kinetic type
sits above the head, a huge faded "ghost" word sits behind the speaker, lime-green tags and
viewfinder corners give it a camera-HUD feel, and app-window UI cards cover the lower half to show
each step. Fast and tutorial-like, ending on a "follow" card.

## Format
- 1080x1920 9:16, 30 fps, 53.4 s (report.md)

## Pacing
- 20.2 cuts/min, median shot 2.97 s (p10 0.29, p90 5.2). Most "cuts" are graphic or caption swaps
  over the same continuous take (report: 16 of 18 are jump or graphic swaps).
- Speech is cut tight: 5 pauses over 0.18 s, mean 0.21 s. Fastest in the last third (27 cuts/min).

## Framing
- Full body, seated on a black director's chair or standing, centred, with the head at about 0.35
  of the height. The subject is cut out with a soft drop shadow to the right (shots 001, 007).
- There are no punch-ins. Scale changes between seated and standing segments (shots 004–008).

## Captions & text
- Line 1: small grey monospace lead-in ("and here is the exact"), y≈0.06–0.12, left-aligned
  (shot_003).
- Line 2: the key word, large and black in a condensed monospace/pixel font (~10% of width per
  letter). The letters scramble into random glyphs before settling ("this vzcej" → "this video"),
  and a small lime square marks the end of the word (hook_sheet).
- Lime-green label pills: "step 01", "prompt 02", "pov:", "live", "100% automated" (shot_010).
- Ghost word: very large light-grey pixel type behind the subject, cropped by the frame edge
  ("this", "100%", "style", "final"; hook_sheet, shot_010).
- Hand-drawn lime ellipse circling the key word ("now", "3–4", "claude", "PROMPT").
- HUD: lime corner brackets, a "● rec/live" tag, a timecode top right and "1080×1920 · 30s" bottom left
  (shot_001, end card).

## Graphics & B-roll
- Mock app windows ("Claude Code" panel, a workflow.md card, a timeline) slide over the lower body
  (shots 003, 010–016).
- Lime folder icons, file thumbnails, a cursor click and a block progress bar ("■■■■□□□ 33%").

## Colour
- Very bright white set: luma 228, saturation 0.035, neutral. The only accent is lime (#d4ff2a-ish)
  plus black type.

## Sound
- -15.3 LUFS, peak -0.2 dB. Music is unclear (the floor is -47 dB). Small UI/glitch sfx are likely
  on the text swaps.

## Hook & ending
- Hook: the "pov: this video that you are watching right now was completely 100% automated" type
  sequence in the first 5 s.
- Ending: a comment-keyword CTA ("comment the word PROMPT"), a recap card, then a "follow @handle"
  end card with HUD.

## Copied by the renderer (build.py)
- Tight pause cutting and the shot-length rhythm
- White, desaturated grade
- Static title lines (grey lead-in + big black keyword) at the same positions, label pills as
  static texts, and full-screen or inset images for the UI cards
- Loudness to about -15 LUFS, plus sfx if you supply them

## Needs manual work / not copied by build.py
- **Subject cut-out onto a white set with a drop shadow.** This needs a person-segmentation model.
  It's easiest if you film against a plain white or light wall.
- **Glitch/scramble type reveals, ghost words, the drawn ellipse, progress bar animation, HUD
  timecode and sliding UI cards.** These are motion graphics. I can build them as code with
  Remotion (a reusable template you fill per video) and lay them over your footage.
- **Pixel/monospace font.** The bundled fonts are Montserrat, Inter and Anton. I'd use a free
  pixel/mono font such as Space Mono, VT323 or Silkscreen (all SIL OFL).
