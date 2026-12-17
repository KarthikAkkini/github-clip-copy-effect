import type {ReelProps} from './types';

// Example script. Copy this shape for each new video; times are seconds on the output timeline.
export const demoScript: ReelProps = {
  duration: 22,
  speaker: {src: null, foreground: null, trimStart: 0, scale: 1, offsetY: 0},
  hudLabel: 'live',
  hudFooter: '1080×1920 · 30fps · auto-edit',
  beats: [
    {from: 0, to: 1.6, tag: 'pov:', keyword: 'this reel', ghost: 'this'},
    {from: 1.6, to: 3.4, lead: 'was edited', keyword: 'by itself', circle: true, ghost: 'auto'},
    {from: 3.4, to: 5.2, tag: '100% automated', keyword: 'zero clicks', progress: 72, ghost: '100%'},
    {
      from: 5.2,
      to: 8.6,
      tag: 'step 01',
      lead: 'start with one',
      keyword: 'brief',
      ghost: '01',
      card: {
        title: 'brief.md',
        kind: 'list',
        lines: ['Hook in 3 seconds', 'One idea per beat', 'Big keyword on screen', 'End with a CTA'],
        highlight: 2,
      },
    },
    {
      from: 8.6,
      to: 12.2,
      tag: 'step 02',
      lead: 'then hand it to',
      keyword: 'the agent',
      circle: true,
      ghost: '02',
      card: {
        title: 'Claude Code',
        badge: 'connected',
        kind: 'app',
        lines: ['Cut my clip in this style and add the graphics', 'Transcribed 41 words', 'Planned 9 beats', 'Rendering…'],
      },
    },
    {
      from: 12.2,
      to: 15.6,
      tag: 'step 03',
      lead: 'watch it',
      keyword: 'render',
      sub: 'beat by beat',
      ghost: '03',
      card: {title: 'Timeline', kind: 'timeline', lines: []},
    },
    {from: 15.6, to: 18.6, lead: 'comment the word', keyword: 'STYLE', circle: true, sub: 'and I’ll send the template', ghost: 'style'},
  ],
  end: {seconds: 3.4, tag: 'follow for more', handle: '@yourhandle', sub: '3 steps · 1 template', ghost: 'follow'},
  beatSfx: null,
  music: null,
  musicVolume: 0.12,
};
