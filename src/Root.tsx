import React from 'react';
import { Composition } from 'remotion';
import { FullVideo } from './FullVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Main"
        component={() => <FullVideo isHD={false} />}
        durationInFrames={1350}
        fps={30}
        width={540}
        height={960}
      />
      <Composition
        id="MainHD"
        component={() => <FullVideo isHD={true} />}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
