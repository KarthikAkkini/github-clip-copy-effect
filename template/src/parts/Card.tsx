import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Card as CardT} from '../types';
import {C, mono, sans} from '../theme';

/** App window that springs up over the lower half of the frame. */
export const Card: React.FC<{card: CardT; frames: number}> = ({card, frames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inP = spring({frame, fps, config: {damping: 18, stiffness: 140}});
  const outP = spring({frame: frame - (frames - 6), fps, config: {damping: 20, stiffness: 200}});
  const y = (1 - inP) * 900 + outP * 900;
  const kind = card.kind ?? 'app';

  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        right: 90,
        top: 1080,
        minHeight: 560,
        transform: `translateY(${y}px)`,
        background: C.card,
        borderRadius: 30,
        boxShadow: '0 40px 90px rgba(0,0,0,0.16), 0 4px 14px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        fontFamily: sans,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '26px 34px',
          borderBottom: `2px solid ${C.cardLine}`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 32, fontWeight: 600, color: C.ink}}>
          <span style={{color: '#D97757', fontSize: 22}}>◆</span>
          {card.title}
        </div>
        {card.badge ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#fff',
              borderRadius: 30,
              padding: '8px 18px',
              fontSize: 22,
              color: '#2E9E5B',
              fontWeight: 500,
            }}
          >
            <span style={{width: 12, height: 12, borderRadius: 6, background: '#2E9E5B'}} />
            {card.badge}
          </div>
        ) : null}
      </div>

      <div style={{padding: '28px 34px'}}>
        {kind === 'timeline' ? (
          <Timeline frame={frame} />
        ) : (
          card.lines.map((line, i) => {
            const visible = frame >= 6 + i * 5;
            const hi = card.highlight === i;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  padding: '14px 16px',
                  marginBottom: 6,
                  borderRadius: 12,
                  background: hi ? C.lime : kind === 'app' && i === 0 ? '#EEECE5' : 'transparent',
                  opacity: visible ? 1 : 0,
                  transform: `translateY(${visible ? 0 : 12}px)`,
                  fontSize: 28,
                  color: C.ink,
                }}
              >
                {kind === 'list' ? (
                  <span style={{fontFamily: mono, color: C.grey, fontSize: 24}}>{String(i + 1).padStart(2, '0')}</span>
                ) : i > 0 ? (
                  <span style={{color: '#2E9E5B', fontSize: 24}}>✓</span>
                ) : null}
                <span>{line}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

const Timeline: React.FC<{frame: number}> = ({frame}) => {
  const tracks = [
    {color: C.lime, clips: [0.1, 0.16, 0.12, 0.2, 0.14]},
    {color: '#5AA9F0', clips: [0.22, 0.18, 0.25, 0.2]},
    {color: '#9A9A96', clips: [0.9]},
  ];
  return (
    <div style={{background: '#1A1A1A', borderRadius: 16, padding: 22, position: 'relative'}}>
      {tracks.map((t, ti) => (
        <div key={ti} style={{display: 'flex', gap: 8, marginBottom: 12}}>
          {t.clips.map((w, ci) => (
            <div
              key={ci}
              style={{
                width: `${w * 100}%`,
                height: 36,
                borderRadius: 6,
                background: t.color,
                opacity: frame >= 6 + (ti * 4 + ci) * 2 ? 1 : 0,
              }}
            />
          ))}
        </div>
      ))}
      <div
        style={{
          position: 'absolute',
          top: 10,
          bottom: 10,
          left: `${8 + ((frame * 1.2) % 84)}%`,
          width: 3,
          background: '#fff',
        }}
      />
    </div>
  );
};
