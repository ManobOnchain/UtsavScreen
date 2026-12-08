import type {BuiltinTrackId} from '../types';

let sharedCtx: AudioContext | null = null;
let musicTimer: number | null = null;
let stepIndex = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtor) return null;
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

const TRACK_SEQUENCES: Record<
  BuiltinTrackId,
  {tempoMs: number; wave: OscillatorType; notes: number[]}
> = {
  // Warm celebratory arpeggio inspired by classic celebration chimes
  birthday_chime: {
    tempoMs: 360,
    wave: 'triangle',
    notes: [261.63, 261.63, 293.66, 261.63, 349.23, 329.63, 0, 261.63, 261.63, 293.66, 261.63, 392.0, 349.23, 0],
  },
  // Gentle evening pentatonic lantern melody
  festive_lantern: {
    tempoMs: 420,
    wave: 'sine',
    notes: [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 293.66, 329.63, 392.0, 440.0, 349.23],
  },
  // Warm ambient acoustic lounge progression
  lounge_acoustic: {
    tempoMs: 520,
    wave: 'sine',
    notes: [220.0, 261.63, 329.63, 392.0, 329.63, 261.63, 246.94, 293.66, 392.0, 493.88, 392.0, 293.66],
  },
  // Uplifting ceremony fanfare
  grand_fanfare: {
    tempoMs: 320,
    wave: 'triangle',
    notes: [261.63, 329.63, 392.0, 523.25, 392.0, 523.25, 659.25, 523.25, 440.0, 392.0, 523.25, 0],
  },
};

function playSoftNote(freq: number, wave: OscillatorType, durationSec = 0.45): void {
  const ctx = getAudioContext();
  if (!ctx || freq <= 0) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function startBuiltinMusic(trackId: BuiltinTrackId): void {
  stopBuiltinMusic();
  const seq = TRACK_SEQUENCES[trackId] || TRACK_SEQUENCES.birthday_chime;
  stepIndex = 0;

  const tick = () => {
    const note = seq.notes[stepIndex % seq.notes.length];
    playSoftNote(note, seq.wave, seq.tempoMs / 1000 * 1.25);
    stepIndex += 1;
  };

  tick();
  musicTimer = window.setInterval(tick, seq.tempoMs);
}

export function stopBuiltinMusic(): void {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function playRocketWhoosh(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(580, now + 0.45);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.04, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.5);
}

export function playFireworkExplosion(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.45);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const decay = Math.pow(1 - i / bufferSize, 2.4);
    data[i] = (Math.random() * 2 - 1) * decay;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1100, now);
  filter.frequency.exponentialRampToValueAtTime(180, now + 0.42);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
}

export function extractYoutubeVideoId(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase().replace(/^(www\.|m\.)/, '');
    let candidate = '';
    if (host === 'youtu.be') {
      candidate = parsed.pathname.slice(1).split('/')[0] || '';
    } else if (
      host === 'youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v') || '';
      } else if (
        parsed.pathname.startsWith('/embed/') ||
        parsed.pathname.startsWith('/shorts/') ||
        parsed.pathname.startsWith('/live/') ||
        parsed.pathname.startsWith('/v/')
      ) {
        candidate = parsed.pathname.split('/')[2] || '';
      }
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
  } catch {
    return null;
  }
}
