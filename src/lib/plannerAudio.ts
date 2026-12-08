"use client";

/**
 * Zero-dependency Web Audio tactile sound synthesizer for the Plan Your Feast modal.
 * Produces warm, buttery, organic marimba/glassy micro-sounds with zero network files.
 */

let audioCtx: AudioContext | null = null;
let muted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || muted) return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isPlannerSoundMuted(): boolean {
  return muted;
}

export function setPlannerSoundMuted(nextMuted: boolean): void {
  muted = nextMuted;
}

function playTone({
  freqStart,
  freqEnd,
  duration,
  gainPeak,
  type = "sine",
  delay = 0,
}: {
  freqStart: number;
  freqEnd?: number;
  duration: number;
  gainPeak: number;
  type?: OscillatorType;
  delay?: number;
}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd && freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration * 0.75);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

/** Soft, buttery tactile pop when selecting a card, dish, or pill. */
export function playSelectPop(): void {
  playTone({
    freqStart: 410,
    freqEnd: 620,
    duration: 0.085,
    gainPeak: 0.075,
    type: "sine",
  });
  playTone({
    freqStart: 820,
    freqEnd: 940,
    duration: 0.06,
    gainPeak: 0.025,
    type: "triangle",
    delay: 0.012,
  });
}

/** Crisp, gentle wooden micro-tick for slider / +/- guest adjustments. */
export function playTick(): void {
  playTone({
    freqStart: 680,
    freqEnd: 520,
    duration: 0.038,
    gainPeak: 0.045,
    type: "triangle",
  });
}

/** Silky two-note directional chime for Continue / Back navigation. */
export function playStepWhoosh(direction: "forward" | "back"): void {
  if (direction === "forward") {
    playTone({
      freqStart: 523.25, // C5
      duration: 0.11,
      gainPeak: 0.055,
      type: "sine",
    });
    playTone({
      freqStart: 659.25, // E5
      duration: 0.14,
      gainPeak: 0.065,
      type: "sine",
      delay: 0.045,
    });
  } else {
    playTone({
      freqStart: 587.33, // D5
      duration: 0.09,
      gainPeak: 0.045,
      type: "sine",
    });
    playTone({
      freqStart: 440, // A4
      duration: 0.11,
      gainPeak: 0.05,
      type: "sine",
      delay: 0.04,
    });
  }
}

/** Joyful warm ascending major-9th arpeggio on final quote confirmation. */
export function playCelebrate(): void {
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]; // C5 E5 G5 B5 D6
  notes.forEach((freq, i) => {
    playTone({
      freqStart: freq,
      duration: 0.24,
      gainPeak: 0.06,
      type: i % 2 === 0 ? "sine" : "triangle",
      delay: i * 0.055,
    });
  });
}
