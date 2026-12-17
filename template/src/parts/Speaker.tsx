import React from 'react';
import {AbsoluteFill, staticFile, useVideoConfig} from 'remotion';
import {Video} from '@remotion/media';
import type {Speaker as SpeakerT} from '../types';
import {mono} from '../theme';

/**
 * Speaker layer.
 * - With `foreground` (transparent WebM): the cut-out subject with a soft drop shadow, like the reference.
 * - With only `src`: the clip is multiplied onto the white set. Film against a white or light wall
 *   and the wall disappears, so ghost words behind still show through.
 * - With neither: a placeholder silhouette.
 */
export const Speaker: React.FC<{speaker: SpeakerT}> = ({speaker}) => {
  const {fps} = useVideoConfig();
  const scale = speaker.scale ?? 1;
  const offsetY = speaker.offsetY ?? 0;
  const trimBefore = Math.round((speaker.trimStart ?? 0) * fps);
  const frameStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `translateY(${offsetY}px) scale(${scale})`,
  };

  if (speaker.foreground) {
    return (
      <AbsoluteFill>
        <Video
          src={staticFile(speaker.foreground)}
          trimBefore={trimBefore}
          muted={Boolean(speaker.src)}
          style={{...frameStyle, filter: 'drop-shadow(40px 30px 40px rgba(0,0,0,0.22))'}}
        />
        {speaker.src ? (
          // audio only from the original
          <Video src={staticFile(speaker.src)} trimBefore={trimBefore} style={{opacity: 0, width: 1, height: 1}} />
        ) : null}
      </AbsoluteFill>
    );
  }

  if (speaker.src) {
    return (
      <AbsoluteFill style={{mixBlendMode: 'multiply'}}>
        <Video
          src={staticFile(speaker.src)}
          trimBefore={trimBefore}
          style={{...frameStyle, filter: 'brightness(1.12) contrast(1.08) saturate(0.8)'}}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{transform: `translateY(${offsetY}px) scale(${scale})`}}>
      <svg viewBox="0 0 1080 1920" style={{width: '100%', height: '100%'}}>
        <defs>
          <filter id="sh" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="40" dy="30" stdDeviation="30" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter="url(#sh)" fill="#3A3A38">
          <circle cx="540" cy="690" r="105" />
          <path d="M 330 1080 Q 340 830 540 820 Q 740 830 750 1080 L 760 1480 L 320 1480 Z" />
          <path d="M 360 1470 L 470 1470 L 460 1800 L 380 1800 Z M 610 1470 L 720 1470 L 700 1800 L 620 1800 Z" />
        </g>
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 1140,
          width: '100%',
          textAlign: 'center',
          fontFamily: mono,
          fontSize: 24,
          color: 'rgba(255,255,255,0.7)',
        }}
      >
        [ your clip goes here ]
      </div>
    </AbsoluteFill>
  );
};
