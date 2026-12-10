import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Vectors } from './scenes/Scene2Vectors';
import { Scene3Attention } from './scenes/Scene3Attention';
import { Scene4Prediction } from './scenes/Scene4Prediction';
import { Scene5Outro } from './scenes/Scene5Outro';

export const FullVideo: React.FC<{ isHD?: boolean }> = ({ isHD = false }) => {
  const frame = useCurrentFrame();
  const scale = isHD ? 1 : 0.5;
  const gridShift = interpolate(frame, [0, 1350], [0, 260]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, overflow: 'hidden' }}>
      {/* الصوت المتزامن */}
      <Sequence from={62} durationInFrames={20}><Audio src={staticFile('sfx/hit.wav')} volume={0.75} /></Sequence>
      <Sequence from={105} durationInFrames={20}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.65} /></Sequence>
      <Sequence from={370} durationInFrames={20}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.65} /></Sequence>
      <Sequence from={565} durationInFrames={50}><Audio src={staticFile('sfx/riser.wav')} volume={0.6} /></Sequence>
      <Sequence from={615} durationInFrames={20}><Audio src={staticFile('sfx/hit.wav')} volume={0.8} /></Sequence>
      <Sequence from={765} durationInFrames={20}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.65} /></Sequence>
      <Sequence from={800} durationInFrames={10}><Audio src={staticFile('sfx/tick.wav')} volume={0.55} /></Sequence>
      <Sequence from={855} durationInFrames={10}><Audio src={staticFile('sfx/tick.wav')} volume={0.55} /></Sequence>
      <Sequence from={910} durationInFrames={10}><Audio src={staticFile('sfx/tick.wav')} volume={0.55} /></Sequence>
      <Sequence from={965} durationInFrames={10}><Audio src={staticFile('sfx/tick.wav')} volume={0.65} /></Sequence>
      <Sequence from={1110} durationInFrames={20}><Audio src={staticFile('sfx/hit.wav')} volume={0.7} /></Sequence>

      <div
        style={{
          width: 1080,
          height: 1920,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          position: 'relative',
          background: `radial-gradient(circle at 25% 18%, #162442 0%, ${THEME.bg} 70%)`,
        }}
      >
        {/* شبكة Parallax */}
        <div
          style={{
            position: 'absolute',
            inset: -200,
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.055) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            transform: `translateY(${gridShift}px)`,
          }}
        />

        {/* جسيمات عمق ثابتة البذرة */}
        {Array.from({ length: 14 }).map((_, i) => {
          const x = random(`px-${i}`) * 1000 + 40;
          const baseY = random(`py-${i}`) * 1850;
          const y = (baseY + frame * (0.6 + random(`sp-${i}`) * 1.1)) % 1920;
          const size = 4 + random(`sz-${i}`) * 6;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: size,
                height: size,
                borderRadius: '50%',
                backgroundColor: THEME.accent,
                opacity: 0.2,
              }}
            />
          );
        })}

        <Sequence from={0} durationInFrames={120}><Scene1Hook /></Sequence>
        <Sequence from={120} durationInFrames={270}><Scene2Vectors /></Sequence>
        <Sequence from={390} durationInFrames={390}><Scene3Attention /></Sequence>
        <Sequence from={780} durationInFrames={330}><Scene4Prediction /></Sequence>
        <Sequence from={1110} durationInFrames={240}><Scene5Outro /></Sequence>
      </div>
    </AbsoluteFill>
  );
};
