import { loadFont } from '@remotion/google-fonts/Cairo';

const { fontFamily } = loadFont('normal', {
  weights: ['500', '700', '900'],
  subsets: ['arabic'],
});

export const ARABIC_FONT = fontFamily;
