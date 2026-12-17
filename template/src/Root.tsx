import React from 'react';
import {CalculateMetadataFunction, Composition} from 'remotion';
import {StyleReel} from './StyleReel';
import type {ReelProps} from './types';
import {demoScript} from './demo-script';

const calculateMetadata: CalculateMetadataFunction<ReelProps> = ({props}) => ({
  durationInFrames: Math.max(1, Math.ceil(props.duration * 30)),
});

export const RemotionRoot: React.FC = () => (
  <Composition
    id="StyleReel"
    component={StyleReel}
    durationInFrames={660}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={demoScript}
    calculateMetadata={calculateMetadata}
  />
);
