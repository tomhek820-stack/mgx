import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { ARABIC_FONT } from '../font';

const STEPS = ['كلمة', 'أوزان', 'فكرة'];

export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOut = interpolate(frame, [215, 240], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        fontFamily: ARABIC_FONT,
        color: THEME.text,
        padding: '120px 80px',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <div style={{ fontSize: 44, fontWeight: 700, color: THEME.accent, marginBottom: 40 }}>
        الخلاصة
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 36, width: '100%', alignItems: 'center' }}>
        {STEPS.map((step, i) => {
          const s = spring({ frame: frame - i * 24, fps, config: { damping: 13, stiffness: 150 } });
          return (
            <div
              key={step}
              style={{
                width: '78%',
                padding: '32px 44px',
                borderRadius: 28,
                backgroundColor: i === 2 ? 'rgba(245, 158, 11, 0.16)' : THEME.surface,
                border: `2px solid ${i === 2 ? THEME.decision : THEME.accent}`,
                textAlign: 'center',
                fontSize: 64,
                fontWeight: 900,
                transform: `scale(${s})`,
                opacity: s,
              }}
            >
              {step}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 70,
          fontSize: 44,
          fontWeight: 700,
          color: THEME.muted,
          opacity: interpolate(frame, [95, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        الذكاء هو رياضيات تفهم السياق
      </div>
    </AbsoluteFill>
  );
};
