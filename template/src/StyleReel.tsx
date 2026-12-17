import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import type {Beat, ReelProps} from './types';
import {C, PAD, pixel, mono} from './theme';
import {Ghost, Lead, Progress, ScrambleWord, Tag} from './parts/Text';
import {Hud} from './parts/Hud';
import {Card} from './parts/Card';
import {Speaker} from './parts/Speaker';

const BeatBack: React.FC<{beat: Beat}> = ({beat}) =>
  beat.ghost ? <Ghost text={beat.ghost} top={beat.card ? 330 : 560} /> : null;

const BeatFront: React.FC<{beat: Beat; frames: number; index: number}> = ({beat, frames, index}) => {
  const kwSize = (beat.keyword?.length ?? 0) > 9 ? 120 : 150;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: PAD, right: PAD, top: 190}}>
        {beat.tag ? (
          <div style={{marginBottom: 14}}>
            <Tag text={beat.tag} />
          </div>
        ) : null}
        {beat.lead ? <Lead text={beat.lead} /> : null}
        {beat.keyword ? (
          <div style={{marginTop: 6}}>
            <ScrambleWord text={beat.keyword} size={kwSize} seed={`b${index}`} circle={beat.circle} />
          </div>
        ) : null}
        {beat.sub ? (
          <div style={{marginTop: 14}}>
            <Lead text={beat.sub} size={36} delay={8} />
          </div>
        ) : null}
        {beat.progress !== undefined ? <Progress to={beat.progress} frames={frames} /> : null}
      </div>
      {beat.card ? <Card card={beat.card} frames={frames} /> : null}
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{end: ReelProps['end']}> = ({end}) => (
  <AbsoluteFill style={{background: C.bg}}>
    <Ghost text={end.ghost} top={1000} />
    <div style={{position: 'absolute', left: PAD, right: PAD, top: 640}}>
      <Tag text={end.tag} rotate={-4} />
      <div style={{marginTop: 18}}>
        <ScrambleWord text={end.handle} size={130} seed="end" />
      </div>
      <div style={{marginTop: 18}}>
        <Lead text={end.sub} size={34} delay={10} />
      </div>
    </div>
  </AbsoluteFill>
);

export const StyleReel: React.FC<ReelProps> = (props) => {
  const {fps, durationInFrames} = useVideoConfig();
  const endFrames = Math.round(props.end.seconds * fps);
  const bodyFrames = durationInFrames - endFrames;
  const beats = props.beats.map((b) => ({
    beat: b,
    from: Math.round(b.from * fps),
    frames: Math.max(1, Math.round((b.to - b.from) * fps)),
  }));

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: mono}}>
      {/* back: ghost words */}
      {beats.map(({beat, from, frames}, i) => (
        <Sequence key={`g${i}`} from={from} durationInFrames={frames} layout="none">
          <BeatBack beat={beat} />
        </Sequence>
      ))}

      {/* speaker */}
      <Sequence durationInFrames={bodyFrames} layout="none">
        <Speaker speaker={props.speaker} />
      </Sequence>

      {/* front: type, tags, cards */}
      {beats.map(({beat, from, frames}, i) => (
        <Sequence key={`f${i}`} from={from} durationInFrames={frames} layout="none">
          <BeatFront beat={beat} frames={frames} index={i} />
        </Sequence>
      ))}

      {/* end card */}
      <Sequence from={bodyFrames} durationInFrames={endFrames} layout="none">
        <EndCard end={props.end} />
      </Sequence>

      <Hud label={props.hudLabel} footer={props.hudFooter} />

      {props.beatSfx
        ? beats.map(({from}, i) => (
            <Sequence key={`s${i}`} from={from} durationInFrames={fps} layout="none">
              <Audio src={staticFile(props.beatSfx!)} volume={0.5} />
            </Sequence>
          ))
        : null}
      {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume ?? 0.12} /> : null}
    </AbsoluteFill>
  );
};

// keep the pixel font referenced so it loads even when no beat uses it yet
export const _fonts = pixel;
