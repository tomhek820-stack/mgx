import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/sfx');
fs.mkdirSync(outDir, { recursive: true });
const SR = 44100;

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const buf = Buffer.alloc(44 + numSamples * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + numSamples * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(outDir, filename), buf);
}

let seed = 1337;
const nextRand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296 - 0.5;
};

// 1. Hit
{
  const len = Math.floor(SR * 0.35);
  const s = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const freq = 42 + 110 * Math.exp(-t * 28);
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.exp(-t * 11);
    const click = t < 0.025 ? nextRand() * (1 - t / 0.025) * 0.6 : 0;
    s[i] = (Math.sin(phase) * env + click) * 0.55;
  }
  writeWav('hit.wav', s);
}

// 2. Whoosh
{
  const len = Math.floor(SR * 0.45);
  const s = new Float32Array(len);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = Math.sin(Math.PI * t);
    const alpha = 0.04 + 0.25 * env;
    lp = lp + alpha * (nextRand() * 2 - lp);
    s[i] = lp * env * 0.5;
  }
  writeWav('whoosh.wav', s);
}

// 3. Riser
{
  const len = Math.floor(SR * 1.5);
  const s = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const freq = 110 + 540 * (t * t);
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.pow(t, 1.8) * (t > 0.94 ? (1 - t) / 0.06 : 1);
    s[i] = Math.sin(phase) * env * 0.42;
  }
  writeWav('riser.wav', s);
}

// 4. Tick
{
  const len = Math.floor(SR * 0.06);
  const s = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    s[i] = Math.sin(2 * Math.PI * (1400 - t * 9000) * t) * Math.exp(-t * 85) * 0.45;
  }
  writeWav('tick.wav', s);
}
