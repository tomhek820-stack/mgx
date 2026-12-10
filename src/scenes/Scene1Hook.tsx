import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { ARABIC_FONT } from '../font';

const WORDS = ['كيف', 'يفهمك', 'الذكاء', 'الاصطناعي؟'];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitProgress = spring({ frame: frame - 62, fps, config: { damping: 12, stiffness: 160 } });
  const shockScale = interpolate(frame, [62, 85], [0.2, 2.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shockOpacity = interpolate(frame, [62, 85], [0.75, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Match Cut توسع نقطة الضوء في نهاية المشهد
  const matchDotScale = interpolate(frame, [104, 120], [1, 32], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        fontFamily: ARABIC_FONT,
        color: THEME.text,
        padding: '120px 80px',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* موجة صدمة عند انقسام الجملة */}
      <div
        style={{
          position: 'absolute',
          width: 420,
          height: 420,
          borderRadius: '50%',
          border: `4px solid ${THEME.accent}`,
          transform: `scale(${shockScale})`,
          opacity: shockOpacity,
        }}
      />

      <div style={{ fontSize: 42, fontWeight: 700, color: THEME.accent, marginBottom: 40, opacity: interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' }) }}>
        في 0.3 ثانية فقط
      </div>

      {/* كلمات الجملة تتحول إلى كتل زجاجية */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: interpolate(splitProgress, [0, 1], [18, 34]) }}>
        {WORDS.map((word, idx) => {
          const enter = spring({ frame: frame - idx * 7, fps, config: { damping: 14, stiffness: 180 } });
          const yOffset = interpolate(enter, [0, 1], [70, 0]) + interpolate(splitProgress, [0, 1], [0, idx % 2 === 0 ? -24 : 24]);
          const rot = interpolate(splitProgress, [0, 1], [0, idx % 2 === 0 ? -3 : 3]);

          return (
            <div
              key={word}
              style={{
                padding: `${interpolate(splitProgress, [0, 1], [8, 22])}px ${interpolate(splitProgress, [0, 1], [10, 32])}px`,
                borderRadius: 24,
                backgroundColor: `rgba(30, 41, 59, ${interpolate(splitProgress, [0, 1], [0, 0.85])})`,
                border: `2px solid rgba(34, 211, 238, ${interpolate(splitProgress, [0, 1], [0, 0.45])})`,
                boxShadow: splitProgress > 0.1 ? '0 22px 44px rgba(0,0,0,0.55)' : 'none',
                transform: `translateY(${yOffset}px) rotate(${rot}deg) scale(${interpolate(enter, [0, 1], [0.82, 1])})`,
                opacity: enter,
                fontSize: 72,
                fontWeight: 900,
              }}
            >
              {word}
            </div>
          );
        })}
      </div>

      {/* نقطة Match Cut للانتقال إلى المشهد الثاني */}
      <div
        style={{
          position: 'absolute',
          bottom: 340,
          width: 44,
          height: 44,
          borderRadius: '50%',
          backgroundColor: THEME.accent,
          boxShadow: `0 0 40px ${THEME.accent}`,
          opacity: interpolate(frame, [96, 106], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          transform: `scale(${matchDotScale})`,
        }}
      />
    </AbsoluteFill>
  );
};
