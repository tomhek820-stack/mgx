import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { ARABIC_FONT } from '../font';

const TOKENS = [
  { word: 'كيف', weight: '0.18', x: 160, y: 470, lx: 300, ly: 530, color: THEME.accent },
  { word: 'يفهمك', weight: '0.64', x: 580, y: 430, lx: 730, ly: 490, color: THEME.accent },
  { word: 'الذكاء؟', weight: '0.91', x: 340, y: 1320, lx: 500, ly: 1360, color: THEME.decision },
];

export const Scene3Attention: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lensIn = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const rotOuter = interpolate(frame, [0, 390], [0, 140]);
  const rotInner = interpolate(frame, [0, 390], [0, -210]);

  // عداد الاحتمالات يقفز نحو الذروة عند الإطار 210
  const pct = interpolate(frame, [120, 230], [12.0, 99.4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const peakGlow = interpolate(frame, [215, 240, 290], [0, 1, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shockScale = interpolate(frame, [225, 265], [0.8, 2.8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shockOp = interpolate(frame, [225, 265], [0.8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Iris Out في آخر 25 إطارًا
  const irisScale = interpolate(frame, [365, 390], [1, 4.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill dir="rtl" style={{ fontFamily: ARABIC_FONT, color: THEME.text, padding: '120px 80px' }}>
      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: THEME.accent }}>
          الخطوة 02 — مصفوفة الانتباه
        </div>
        <div style={{ fontSize: 60, fontWeight: 900, marginTop: 10 }}>
          ربط المعنى بالسياق
        </div>
      </div>

      {/* Trim Paths لخطوط الربط */}
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {TOKENS.map((t, i) => {
          const draw = interpolate(frame, [30 + i * 20, 90 + i * 20], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <line
              key={t.word}
              x1={t.lx}
              y1={t.ly}
              x2={540}
              y2={940}
              stroke={t.color}
              strokeWidth={i === 2 ? 7 : 4}
              strokeOpacity={0.8}
              strokeDasharray={900}
              strokeDashoffset={900 * draw}
            />
          );
        })}
      </svg>

      {/* موجة صدمة لحظة الحسم */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 260,
          top: 940 - 260,
          width: 520,
          height: 520,
          borderRadius: '50%',
          border: `5px solid ${THEME.decision}`,
          transform: `scale(${shockScale})`,
          opacity: shockOp,
        }}
      />

      {/* العدسة البؤرية المركزية */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 260,
          top: 940 - 260,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: `radial-gradient(circle at 30% 28%, rgba(34,211,238,${0.25 + peakGlow * 0.3}), rgba(15,23,42,0.96) 72%)`,
          border: `4px solid ${peakGlow > 0.5 ? THEME.decision : THEME.accent}`,
          boxShadow: `0 30px 90px rgba(0,0,0,0.8), 0 0 ${60 + peakGlow * 80}px rgba(245,158,11,${peakGlow * 0.5})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${lensIn * irisScale})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: -26,
            borderRadius: '50%',
            border: `3px dashed rgba(34,211,238,0.45)`,
            transform: `rotate(${rotOuter}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 22,
            borderRadius: '50%',
            border: `2px dashed rgba(248,250,252,0.22)`,
            transform: `rotate(${rotInner}deg)`,
          }}
        />
        <div style={{ fontSize: 40, color: THEME.muted, fontWeight: 700 }}>احتمال التطابق</div>
        <div style={{ fontSize: 96, fontWeight: 900, color: THEME.text }}>{pct.toFixed(1)}%</div>
      </div>

      {/* كتل الكلمات */}
      {TOKENS.map((t, i) => {
        const enter = spring({ frame: frame - (16 + i * 16), fps, config: { damping: 13, stiffness: 160 } });
        return (
          <div
            key={t.word}
            style={{
              position: 'absolute',
              left: t.x,
              top: t.y,
              padding: '22px 34px',
              borderRadius: 24,
              backgroundColor: THEME.surface,
              border: `2px solid ${i === 2 && peakGlow > 0.4 ? THEME.decision : THEME.surfaceBorder}`,
              boxShadow: '0 20px 40px rgba(0,0,0,0.55)',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              transform: `scale(${enter})`,
              opacity: enter,
            }}
          >
            <span style={{ fontSize: 46, fontWeight: 900 }}>{t.word}</span>
            <span style={{ fontSize: 40, fontWeight: 700, color: t.color }}>{t.weight}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
