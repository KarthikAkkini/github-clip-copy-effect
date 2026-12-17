import React from 'react';
import {interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, mono, pixel} from '../theme';

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz#%&@$*0123456789';

/** Letters show random glyphs, then settle left to right (the reference's "this vzcej" → "this video"). */
export const ScrambleWord: React.FC<{text: string; size: number; seed: string; circle?: boolean}> = ({
  text,
  size,
  seed,
  circle,
}) => {
  const frame = useCurrentFrame();
  const shown = text
    .split('')
    .map((ch, i) => {
      if (ch === ' ') return ' ';
      const settleAt = 3 + i * 1.3;
      if (frame >= settleAt) return ch;
      if (frame < i * 0.4) return ' ';
      const r = random(`${seed}-${i}-${Math.floor(frame)}`);
      return GLYPHS[Math.floor(r * GLYPHS.length)];
    })
    .join('');
  const done = frame >= 3 + text.length * 1.3;
  const blink = Math.floor(frame / 8) % 2 === 0;
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span
        style={{
          fontFamily: pixel,
          fontSize: size,
          lineHeight: 0.95,
          color: C.ink,
          letterSpacing: -size * 0.02,
          whiteSpace: 'pre',
        }}
      >
        {shown}
      </span>
      <span
        style={{
          display: 'inline-block',
          width: size * 0.12,
          height: size * 0.12,
          marginLeft: size * 0.05,
          background: C.limeDeep,
          opacity: done ? (blink ? 1 : 0.35) : 0,
        }}
      />
      {circle ? <Ellipse /> : null}
    </span>
  );
};

/** Hand-drawn lime ellipse that draws on around its parent. */
const Ellipse: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = interpolate(frame, [0.25 * fps, 0.7 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const len = 1400;
  return (
    <svg
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
      style={{position: 'absolute', left: '-14%', top: '-28%', width: '128%', height: '156%', overflow: 'visible'}}
    >
      <path
        d="M 30 78 C 20 20, 330 8, 385 52 C 420 90, 300 135, 160 128 C 40 122, 2 92, 55 40"
        fill="none"
        stroke={C.limeDeep}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

/** Small grey monospace line, revealed word by word. */
export const Lead: React.FC<{text: string; size?: number; delay?: number}> = ({text, size = 44, delay = 0}) => {
  const frame = useCurrentFrame() - delay;
  const words = text.split(' ');
  return (
    <div style={{fontFamily: mono, fontSize: size, color: C.grey, letterSpacing: size * 0.04, lineHeight: 1.2}}>
      {words.map((w, i) => (
        <span key={i} style={{opacity: frame >= i * 2.5 ? 1 : 0}}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </div>
  );
};

/** Lime label pill ("step 01", "prompt 02", "pov:"). */
export const Tag: React.FC<{text: string; size?: number; rotate?: number}> = ({text, size = 30, rotate = 0}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 4], [0.6, 1], {extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        display: 'inline-block',
        background: C.lime,
        color: C.ink,
        fontFamily: mono,
        fontSize: size,
        padding: `${size * 0.15}px ${size * 0.4}px`,
        transform: `scale(${s}) rotate(${rotate}deg)`,
        transformOrigin: 'left center',
      }}
    >
      {text}
    </div>
  );
};

/** Huge faded pixel word behind the speaker, cropped by the frame and drifting slowly. */
export const Ghost: React.FC<{text: string; top: number}> = ({text, top}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: -60 - frame * 1.2,
        fontFamily: pixel,
        fontSize: 460,
        lineHeight: 1,
        color: C.ghost,
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

/** ■■■■□□□ 33% */
export const Progress: React.FC<{to: number; frames: number}> = ({to, frames}) => {
  const frame = useCurrentFrame();
  const pct = Math.round(interpolate(frame, [0, Math.max(1, frames * 0.8)], [0, to], {extrapolateRight: 'clamp'}));
  const n = 12;
  const filled = Math.round((pct / 100) * n);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 18}}>
      {Array.from({length: n}).map((_, i) => (
        <div
          key={i}
          style={{
            width: 30,
            height: 30,
            background: i < filled ? C.ink : 'transparent',
            border: `3px solid ${C.ink}`,
          }}
        />
      ))}
      <span style={{fontFamily: mono, fontSize: 28, marginLeft: 14, color: C.ink}}>{pct}%</span>
    </div>
  );
};
