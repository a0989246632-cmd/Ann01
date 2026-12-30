// 柔和抒情輕音樂背景音效引擎 (Web Audio API - 免外部音檔)
// 和弦進行：Fmaj7 -> Em7 -> Dm7 -> Cmaj7 (溫柔鋼琴與柔和長音墊底)

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let intervalId: number | null = null;
let step = 0;

const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94]  // Cmaj7
];

const MELODY: number[] = [
  523.25, 440.0, 392.0, 440.0,
  493.88, 392.0, 349.23, 392.0,
  440.0, 349.23, 329.63, 293.66,
  392.0, 329.63, 261.63, 329.63
];

function ensureCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.16;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
}

function playTone(freq: number, startTime: number, duration: number, type: OscillatorType, volume: number) {
  if (!audioCtx || !masterGain) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);
}

function scheduleBar() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const chord = CHORDS[step % CHORDS.length];

  // Soft warm pad chord
  chord.forEach((f, idx) => {
    playTone(f, now + idx * 0.05, 3.6, 'sine', 0.06);
  });

  // Gentle lyrical piano melody notes
  const baseIdx = (step % 4) * 4;
  for (let i = 0; i < 4; i++) {
    const note = MELODY[(baseIdx + i) % MELODY.length];
    playTone(note, now + i * 0.85, 1.35, 'triangle', 0.09);
  }

  step += 1;
}

export function startBGM() {
  ensureCtx();
  if (intervalId !== null) return;
  scheduleBar();
  intervalId = window.setInterval(scheduleBar, 3400);
}

export function stopBGM() {
  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
}

export function toggleBGM(playing: boolean): boolean {
  if (playing) {
    stopBGM();
    return false;
  } else {
    startBGM();
    return true;
  }
}
