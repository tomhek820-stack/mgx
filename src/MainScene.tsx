import React from 'react';
import { AbsoluteFill } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Cairo';
import { THEME } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['500', '700', '900'],
  subsets: ['arabic'],
});

const TOKENS = [
  { word: 'كيف', weight: '0.18', x: 180, y: 520 },
  { word: 'يفهمك', weight: '0.64', x: 560, y: 480 },
  { word: 'الذكاء؟', weight: '0.91', x: 360, y: 1280 },
];

export const MainScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        overflow: 'hidden',
      }}
    >
      {/* مقياس 0.5 لتحويل تصميم 1080x1920 إلى مسودة 540x960 */}
      <div
        dir="rtl"
        style={{
          width: 1080,
          height: 1920,
          transform: 'scale(0.5)',
          transformOrigin: 'top left',
          position: 'relative',
          fontFamily,
          color: THEME.text,
          background: `radial-gradient(circle at 25% 18%, #162442 0%, ${THEME.bg} 68%)`,
          padding: '120px 80px',
          boxSizing: 'border-box',
        }}
      >
        {/* شبكة خلفية دقيقة */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* العنوان العلوي داخل الهامش الآمن */}
        <div style={{ position: 'relative', textAlign: 'center', marginTop: 40 }}>
          <div style={{ fontSize: 42, fontWeight: 700, color: THEME.accent }}>
            مصفوفة الانتباه
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, marginTop: 12 }}>
            كيف تُوزَن الكلمات؟
          </div>
        </div>

        {/* خطوط الربط (SVG) */}
        <svg
          width={1080}
          height={1920}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <line x1={320} y1={580} x2={540} y2={940} stroke={THEME.accent} strokeWidth={3} strokeOpacity={0.35} />
          <line x1={700} y1={540} x2={540} y2={940} stroke={THEME.accent} strokeWidth={5} strokeOpacity={0.75} />
          <line x1={500} y1={1320} x2={540} y2={940} stroke={THEME.decision} strokeWidth={6} strokeOpacity={0.9} />
        </svg>

        {/* العدسة البؤرية المركزية (تملأ ~60% مع الهالة) */}
        <div
          style={{
            position: 'absolute',
            left: 540 - 260,
            top: 940 - 260,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 32% 30%, rgba(34,211,238,0.28), rgba(15,23,42,0.95) 70%)',
            border: `3px solid ${THEME.accent}`,
            boxShadow:
              '0 30px 90px rgba(0,0,0,0.75), inset 0 2px 18px rgba(255,255,255,0.28), 0 0 60px rgba(34,211,238,0.22)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ fontSize: 40, color: THEME.muted, fontWeight: 700 }}>
            احتمال التطابق
          </div>
          <div style={{ fontSize: 96, fontWeight: 900, color: THEME.text }}>
            99.4%
          </div>
        </div>

        {/* كتل الكلمات (Tokens) */}
        {TOKENS.map((t) => (
          <div
            key={t.word}
            style={{
              position: 'absolute',
              left: t.x,
              top: t.y,
              padding: '22px 36px',
              borderRadius: 24,
              backgroundColor: THEME.surface,
              border: `2px solid ${THEME.surfaceBorder}`,
              boxShadow: '0 20px 40px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <span style={{ fontSize: 48, fontWeight: 900 }}>{t.word}</span>
            <span style={{ fontSize: 40, fontWeight: 700, color: THEME.accent }}>{t.weight}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
