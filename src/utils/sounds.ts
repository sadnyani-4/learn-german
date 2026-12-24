type SoundName = 'click' | 'correct' | 'wrong' | 'flip' | 'complete' | 'timerTick' | 'timerDone';

const MUTE_KEY = 'goethe-b2-meister-muted';

let ctx: AudioContext | null = null;

function getMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function isSoundMuted(): boolean {
  return getMuted();
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

export function toggleSoundMuted(): boolean {
  const next = !getMuted();
  setSoundMuted(next);
  return next;
}

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  if (!AC) return null;
  try {
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') {
      // Fire and forget; must be called from user gesture in most browsers.
      void ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

function now(c: AudioContext): number {
  return c.currentTime;
}

function tone(
  c: AudioContext,
  opts: {
    freq: number;
    duration: number;
    type?: OscillatorType;
    volume?: number;
    attack?: number;
    release?: number;
    delay?: number;
    detune?: number;
    sweepTo?: number;
  }
) {
  const t0 = now(c) + (opts.delay || 0);
  const attack = opts.attack ?? 0.01;
  const release = opts.release ?? 0.06;
  const duration = Math.max(0.02, opts.duration);
  const volume = opts.volume ?? 0.06;

  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = opts.type || 'sine';
  osc.frequency.setValueAtTime(opts.freq, t0);
  if (opts.sweepTo) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, opts.sweepTo), t0 + duration);
  }
  if (opts.detune) osc.detune.setValueAtTime(opts.detune, t0);

  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + duration + release);
}

function safePlay(fn: (c: AudioContext) => void) {
  if (getMuted()) return;
  try {
    const c = ensureContext();
    if (!c) return;
    fn(c);
  } catch {
    // Audio unsupported/blocked - fail silently.
  }
}

export function playClick() {
  safePlay((c) => {
    tone(c, { freq: 420, sweepTo: 180, duration: 0.045, type: 'sine', volume: 0.035, attack: 0.002, release: 0.03 });
  });
}

export function playCorrect() {
  safePlay((c) => {
    // Bright ascending two-note chime (C5 -> E5)
    tone(c, { freq: 523.25, duration: 0.12, type: 'sine', volume: 0.06, attack: 0.005, release: 0.05, delay: 0 });
    tone(c, { freq: 659.25, duration: 0.14, type: 'sine', volume: 0.055, attack: 0.005, release: 0.06, delay: 0.08 });
  });
}

export function playWrong() {
  safePlay((c) => {
    // Gentle low muted thud/drop
    tone(c, { freq: 220, sweepTo: 130, duration: 0.14, type: 'triangle', volume: 0.04, attack: 0.003, release: 0.05, delay: 0 });
    tone(c, { freq: 165, sweepTo: 110, duration: 0.16, type: 'sine', volume: 0.025, attack: 0.01, release: 0.05, delay: 0.05 });
  });
}

export function playFlip() {
  safePlay((c) => {
    // Quick airy swoosh/tick
    tone(c, { freq: 900, sweepTo: 500, duration: 0.05, type: 'triangle', volume: 0.02, attack: 0.001, release: 0.02 });
    tone(c, { freq: 1400, sweepTo: 900, duration: 0.025, type: 'sine', volume: 0.012, attack: 0.001, release: 0.015, delay: 0.01 });
  });
}

export function playComplete() {
  safePlay((c) => {
    // Warm short 3-note arpeggio
    tone(c, { freq: 392.0, duration: 0.16, type: 'sine', volume: 0.045, attack: 0.006, delay: 0 });      // G4
    tone(c, { freq: 523.25, duration: 0.18, type: 'sine', volume: 0.05, attack: 0.006, delay: 0.09 });   // C5
    tone(c, { freq: 659.25, duration: 0.22, type: 'triangle', volume: 0.04, attack: 0.008, delay: 0.18 }); // E5
  });
}

export function playTimerTick() {
  safePlay((c) => {
    tone(c, { freq: 880, duration: 0.03, type: 'sine', volume: 0.02, attack: 0.001, release: 0.02 });
  });
}

export function playTimerDone() {
  safePlay((c) => {
    // Crisp soft bell chime
    tone(c, { freq: 880, duration: 0.28, type: 'sine', volume: 0.055, attack: 0.002, release: 0.12, delay: 0 });
    tone(c, { freq: 1320, duration: 0.22, type: 'sine', volume: 0.02, attack: 0.002, release: 0.1, delay: 0.02 });
    tone(c, { freq: 660, duration: 0.35, type: 'triangle', volume: 0.02, attack: 0.01, release: 0.15, delay: 0.05 });
  });
}

export function play(name: SoundName) {
  switch (name) {
    case 'click': return playClick();
    case 'correct': return playCorrect();
    case 'wrong': return playWrong();
    case 'flip': return playFlip();
    case 'complete': return playComplete();
    case 'timerTick': return playTimerTick();
    case 'timerDone': return playTimerDone();
  }
}
