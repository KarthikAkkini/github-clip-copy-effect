import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, mono} from '../theme';

const Corner: React.FC<{x: 'left' | 'right'; y: 'top' | 'bottom'}> = ({x, y}) => (
  <div
    style={{
      position: 'absolute',
      [x]: 56,
      [y]: 56,
      width: 54,
      height: 54,
      [`border${y === 'top' ? 'Top' : 'Bottom'}`]: `6px solid ${C.limeDeep}`,
      [`border${x === 'left' ? 'Left' : 'Right'}`]: `6px solid ${C.limeDeep}`,
    }}
  />
);

const tc = (frame: number, fps: number) => {
  const f = frame % fps;
  const s = Math.floor(frame / fps);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(f)}`;
};

/** Camera-viewfinder overlay: lime corners, ● rec/live tag, timecode, format caption. */
export const Hud: React.FC<{label: string; footer: string}> = ({label, footer}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dotOn = Math.floor(frame / 15) % 2 === 0;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Corner x="left" y="top" />
      <Corner x="right" y="top" />
      <Corner x="left" y="bottom" />
      <Corner x="right" y="bottom" />
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 84,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: label === 'live' ? C.lime : 'transparent',
          padding: '4px 14px',
          fontFamily: mono,
          fontSize: 26,
          color: label === 'live' ? C.ink : C.grey,
        }}
      >
        <span style={{width: 12, height: 12, borderRadius: 6, background: C.ink, opacity: dotOn ? 1 : 0.2}} />
        {label}
      </div>
      <div style={{position: 'absolute', right: 96, top: 90, fontFamily: mono, fontSize: 24, color: C.grey}}>
        {tc(frame, fps)}
      </div>
      <div style={{position: 'absolute', left: 96, bottom: 84, fontFamily: mono, fontSize: 22, color: C.grey}}>
        {footer}
      </div>
    </AbsoluteFill>
  );
};
