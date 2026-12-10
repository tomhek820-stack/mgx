import React from 'react';
import { Composition } from 'remotion';

const TestScene: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 48,
        fontFamily: 'sans-serif',
      }}
    >
      Ready
    </div>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={TestScene}
      durationInFrames={60}
      fps={30}
      width={540}
      height={960}
    />
  );
};
