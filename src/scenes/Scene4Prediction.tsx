import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { ARABIC_FONT } from '../font';

const PREDICTIONS = [
  { token: 'يحلّل', prob: 94 },
  { token: 'السياق', prob: 88 },
  { token: 'ويبني', prob: 92 },
  { token: 'الإجابة', prob: 97 },
];

export const Scene4Prediction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const maskY = interpolate(frame, [305, 330], [0, 50], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        fontFamily: ARABIC_FONT,
        color: THEME.text,
        padding: '120px 80px',
        clipPath: `inset(${maskY}% 0 ${maskY}% 0)`,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: THEME.decision }}>
          الخطوة 03 — التوليد المتسلسل
        </div>
        <div style={{ fontSize: 60, fontWeight: 900, marginTop: 10 }}>
          يتوقع الكلمة التالية بدقة
        </div>
      </div>

      {/* الجملة المتشكّلة */}
      <div
        style={{
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          border: `2px solid ${THEME.accent}`,
          borderRadius: 28,
          padding: '44px 40px',
          minHeight: 170,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 20,
          alignItems: 'center',
          marginBottom: 60,
          boxShadow: '0 24px 60px rgba(34,211,238,0.14)',
        }}
      >
        {PREDICTIONS.map((p, i) => {
          const appear = spring({ frame: frame - (20 + i * 55), fps, config: { damping: 14, stiffness: 170 } });
          return (
            <span
              key={p.token}
              style={{
                fontSize: 58,
                fontWeight: 900,
                opacity: appear,
                transform: `translateY(${interpolate(appear, [0, 1], [30, 0])}px)`,
                color: i === 3 ? THEME.decision : THEME.text,
              }}
            >
              {p.token}
            </span>
          );
        })}
      </div>

      {/* أشرطة الاحتمال المتسلسلة */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {PREDICTIONS.map((p, i) => {
          const fill = interpolate(frame, [i * 55, i * 55 + 36], [0, p.prob], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div key={p.token}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 42, fontWeight: 700, marginBottom: 12 }}>
                <span>{p.token}</span>
                <span style={{ color: THEME.accent }}>{Math.round(fill)}%</span>
              </div>
              <div style={{ height: 24, borderRadius: 12, backgroundColor: 'rgba(148,163,184,0.18)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${fill}%`,
                    height: '100%',
                    borderRadius: 12,
                    background: `linear-gradient(90deg, ${THEME.accent}, ${THEME.decision})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Third */}
      <div
        style={{
          position: 'absolute',
          bottom: 140,
          right: 80,
          borderRight: `6px solid ${THEME.accent}`,
          paddingRight: 24,
          opacity: interpolate(frame, [20, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 900 }}>Next-Token Prediction</div>
        <div style={{ fontSize: 40, color: THEME.muted }}>كل كلمة تُبنى على ما قبلها</div>
      </div>
    </AbsoluteFill>
  );
};
