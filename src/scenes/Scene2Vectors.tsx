import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';
import { ARABIC_FONT } from '../font';

const ROWS = [
  { word: 'كيف', id: '#1042', bars: [0.35, 0.82, 0.45, 0.61, 0.25] },
  { word: 'يفهمك', id: '#4891', bars: [0.91, 0.48, 0.77, 0.86, 0.54] },
  { word: 'الذكاء', id: '#7720', bars: [0.64, 0.95, 0.88, 0.42, 0.79] },
  { word: 'الاصطناعي', id: '#9103', bars: [0.52, 0.73, 0.94, 0.81, 0.67] },
];

export const Scene2Vectors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wipeOut = interpolate(frame, [248, 270], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        fontFamily: ARABIC_FONT,
        color: THEME.text,
        padding: '120px 80px',
        clipPath: `inset(0 ${wipeOut}% 0 0)`,
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 70 }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: THEME.accent }}>
          الخطوة 01 — التشفير
        </div>
        <div style={{ fontSize: 62, fontWeight: 900, marginTop: 10 }}>
          الكلمات تتحول إلى أرقام
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
        {ROWS.map((row, rIdx) => {
          const cardIn = spring({ frame: frame - rIdx * 14, fps, config: { damping: 14, stiffness: 150 } });
          return (
            <div
              key={row.id}
              style={{
                backgroundColor: THEME.surface,
                border: `2px solid ${THEME.surfaceBorder}`,
                borderRadius: 28,
                padding: '34px 40px',
                boxShadow: '0 24px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.18)',
                transform: `translateX(${interpolate(cardIn, [0, 1], [-120, 0])}px)`,
                opacity: cardIn,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <span style={{ fontSize: 50, fontWeight: 900 }}>{row.word}</span>
                <span style={{ fontSize: 40, fontWeight: 700, color: THEME.accent }}>{row.id}</span>
              </div>

              {/* أشرطة التمثيل الدلالي (Data Visualization) */}
              <div style={{ display: 'flex', gap: 16, height: 84, alignItems: 'flex-end' }}>
                {row.bars.map((val, bIdx) => {
                  const barGrow = spring({
                    frame: frame - (rIdx * 14 + bIdx * 4 + 12),
                    fps,
                    config: { damping: 15, stiffness: 160 },
                  });
                  return (
                    <div
                      key={bIdx}
                      style={{
                        flex: 1,
                        height: `${val * 100 * barGrow}%`,
                        borderRadius: 10,
                        background: bIdx === 1 || bIdx === 2
                          ? `linear-gradient(180deg, ${THEME.accent}, #0284C7)`
                          : 'rgba(148, 163, 184, 0.35)',
                      }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
