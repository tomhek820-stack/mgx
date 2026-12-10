import React from 'react';
import { Composition } from 'remotion';
import { MainScene } from './MainScene';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainScene}
      durationInFrames={30}
      fps={30}
      width={540}
      height={960}
    />
  );
};
