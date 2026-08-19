// Web Audio API Sound Synthesizer for English Master Grade 10

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play an epic, powerful celebratory sound for CORRECT answers (hoành tráng, mạnh mẽ)
 */
export function playCorrectSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Triumphant fanfare notes: C5 (523.25), E5 (659.25), G5 (783.99), C6 (1046.50)
  const notes = [
    { freq: 523.25, start: 0.00, dur: 0.12 },
    { freq: 659.25, start: 0.10, dur: 0.12 },
    { freq: 783.99, start: 0.20, dur: 0.14 },
    { freq: 1046.50, start: 0.32, dur: 0.45 },
    { freq: 1318.51, start: 0.45, dur: 0.55 }, // High harmonic sparkle
  ];

  // Master gain
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.35, now);
  masterGain.connect(ctx.destination);

  notes.forEach(({ freq, start, dur }) => {
    // Primary rich brass oscillator (triangle/sawtooth blend)
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + start);

    // Harmonic sparkle layer
    const shimmer = ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(freq * 2, now + start);
    const shimmerGain = ctx.createGain();

    // Envelope
    noteGain.gain.setValueAtTime(0.001, now + start);
    noteGain.gain.exponentialRampToValueAtTime(0.3, now + start + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

    shimmerGain.gain.setValueAtTime(0.001, now + start);
    shimmerGain.gain.exponentialRampToValueAtTime(0.12, now + start + 0.02);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

    osc.connect(noteGain);
    shimmer.connect(shimmerGain);

    noteGain.connect(masterGain);
    shimmerGain.connect(masterGain);

    osc.start(now + start);
    osc.stop(now + start + dur + 0.05);

    shimmer.start(now + start);
    shimmer.stop(now + start + dur + 0.05);
  });
}

/**
 * Play a soft, gentle, comforting encouraging sound for INCORRECT answers (nhẹ nhàng, khích lệ)
 */
export function playIncorrectSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Warm, soothing two-tone chime (F4 -> D4 -> A3)
  const notes = [
    { freq: 349.23, start: 0.0, dur: 0.35 },
    { freq: 293.66, start: 0.15, dur: 0.45 },
  ];

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.2, now);
  masterGain.connect(ctx.destination);

  notes.forEach(({ freq, start, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + start);

    gain.gain.setValueAtTime(0.001, now + start);
    gain.gain.exponentialRampToValueAtTime(0.2, now + start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now + start);
    osc.stop(now + start + dur + 0.05);
  });
}

/**
 * Play an ultimate grand completion fanfare when submitting full quiz
 */
export function playCompletionSound(scorePercentage: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.3, now);
  masterGain.connect(ctx.destination);

  if (scorePercentage >= 80) {
    // Grand celebratory fanfare
    const chords = [
      { f1: 523.25, f2: 659.25, f3: 783.99, t: 0.0, d: 0.25 }, // C Maj
      { f1: 587.33, f2: 739.99, f3: 880.00, t: 0.25, d: 0.25 }, // D Maj
      { f1: 659.25, f2: 830.61, f3: 987.77, t: 0.5, d: 0.3 }, // E Maj
      { f1: 1046.5, f2: 1318.5, f3: 1567.9, t: 0.8, d: 0.8 }, // C High Grand
    ];

    chords.forEach(({ f1, f2, f3, t, d }) => {
      [f1, f2, f3].forEach((f) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + t);

        g.gain.setValueAtTime(0.001, now + t);
        g.gain.exponentialRampToValueAtTime(0.18, now + t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + t + d);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now + t);
        osc.stop(now + t + d + 0.05);
      });
    });
  } else {
    // Gentle encouraging finish melody
    const gentleNotes = [
      { f: 440.0, t: 0.0, d: 0.3 },
      { f: 523.25, t: 0.25, d: 0.3 },
      { f: 659.25, t: 0.5, d: 0.6 },
    ];
    gentleNotes.forEach(({ f, t, d }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + t);
      g.gain.setValueAtTime(0.001, now + t);
      g.gain.exponentialRampToValueAtTime(0.2, now + t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + d);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + t);
      osc.stop(now + t + d + 0.05);
    });
  }
}

/**
 * Text-to-speech for English pronunciation
 */
export function speakWord(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}
