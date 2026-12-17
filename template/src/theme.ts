import {loadFont as loadPixel} from '@remotion/google-fonts/GeistPixel';
import {loadFont as loadMono} from '@remotion/google-fonts/GeistMono';
import {loadFont as loadSans} from '@remotion/google-fonts/Geist';

export const pixel = loadPixel('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const mono = loadMono('normal', {weights: ['400', '500'], subsets: ['latin']}).fontFamily;
export const sans = loadSans('normal', {weights: ['400', '500', '600'], subsets: ['latin']}).fontFamily;

export const C = {
  bg: '#F4F4F2',
  ink: '#111111',
  grey: '#8A8A86',
  ghost: 'rgba(0,0,0,0.075)',
  lime: '#D9FF3B',
  limeDeep: '#B8E000',
  card: '#FAF9F5',
  cardLine: '#ECEAE3',
};

export const W = 1080;
export const H = 1920;
export const PAD = 96;
