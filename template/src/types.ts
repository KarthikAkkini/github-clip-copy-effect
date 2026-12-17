// Script format for one video in the "white set / pixel type" style.
// All times are in seconds on the OUTPUT timeline.

export type Card = {
  /** Window title, e.g. "Claude Code" */
  title: string;
  /** Small pill on the right of the header, e.g. "connected" */
  badge?: string;
  /** Rows shown in the window */
  lines: string[];
  /** Index of the row to highlight in lime */
  highlight?: number;
  /** "app" = chat-style window, "list" = numbered checklist, "timeline" = edit timeline */
  kind?: 'app' | 'list' | 'timeline';
};

export type Beat = {
  from: number;
  to: number;
  /** Lime label pill, e.g. "step 01" */
  tag?: string;
  /** Small grey lead-in line above the keyword */
  lead?: string;
  /** Big black pixel keyword that scrambles in */
  keyword?: string;
  /** Small grey line under the keyword */
  sub?: string;
  /** Huge faded word behind the speaker */
  ghost?: string;
  /** Draw a lime ellipse around the keyword */
  circle?: boolean;
  /** Block progress bar that fills during the beat, ending at this percent */
  progress?: number;
  /** App window that slides up over the lower half */
  card?: Card;
};

export type Speaker = {
  /** Video in public/ (e.g. "raw.mp4"), or null for a placeholder */
  src: string | null;
  /** Optional transparent foreground (WebM with alpha) made by background removal */
  foreground?: string | null;
  /** Seconds to skip at the start of the source */
  trimStart?: number;
  /** Zoom of the speaker layer (1 = fill frame) */
  scale?: number;
  /** Vertical shift in px (+ moves the speaker down) */
  offsetY?: number;
};

export type ReelProps = {
  duration: number;
  speaker: Speaker;
  beats: Beat[];
  /** HUD status word top-left ("rec" / "live") */
  hudLabel: string;
  /** Bottom-left HUD caption */
  hudFooter: string;
  end: {
    /** Seconds the end card lasts (shown at the very end) */
    seconds: number;
    tag: string;
    handle: string;
    sub: string;
    ghost: string;
  };
  /** Optional tick/glitch sound in public/, played at each beat start */
  beatSfx?: string | null;
  /** Optional music bed in public/ */
  music?: string | null;
  musicVolume?: number;
};
