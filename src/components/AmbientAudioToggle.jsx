import { useEffect, useRef, useState } from 'react';

// Synthesizes a serene, zero-download tanpura-style drone + soft temple chimes
// using the Web Audio API. Replace with an <audio> MP3 later if desired.
export default function AmbientAudioToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const chimeTimerRef = useRef(null);

  const stopAudio = () => {
    if (chimeTimerRef.current) {
      window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      try {
        master.gain.cancelScheduledValues(now);
        master.gain.setTargetAtTime(0.0001, now, 0.25);
      } catch {
        // Ignore fade errors on already-closed contexts
      }
      window.setTimeout(() => {
        ctx.close?.().catch(() => {});
      }, 650);
    }

    ctxRef.current = null;
    masterGainRef.current = null;
    setPlaying(false);
  };

  const startAudio = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctx.resume?.().catch(() => {});

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.4);
    master.connect(ctx.destination);

    // Warm low-pass filter so the drone feels peaceful and silky
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, ctx.currentTime);
    filter.connect(master);

    // Gentle Sa-Pa-Sa tanpura-inspired drone (C3, G3, C4)
    const freqs = [130.81, 196.0, 261.63];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const g = ctx.createGain();
      g.gain.setValueAtTime(idx === 0 ? 0.28 : 0.14, ctx.currentTime);

      // Subtle warm breath modulation
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11 + idx * 0.04, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(idx === 0 ? 0.04 : 0.025, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);

      osc.connect(g);
      g.connect(filter);
      osc.start();
      lfo.start();
    });

    // Soft auspicious pentatonic bell chime every few seconds
    const chimeNotes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    const playChime = () => {
      if (!ctxRef.current || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const note = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];

      const bell = ctx.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(note, now);

      const bellGain = ctx.createGain();
      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.exponentialRampToValueAtTime(0.11, now + 0.06);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      bell.connect(bellGain);
      bellGain.connect(master);
      bell.start(now);
      bell.stop(now + 3.4);
    };

    playChime();
    chimeTimerRef.current = window.setInterval(playChime, 4800);

    ctxRef.current = ctx;
    masterGainRef.current = master;
    setPlaying(true);
  };

  useEffect(() => () => stopAudio(), []);

  const handleToggle = () => {
    if (playing) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={playing ? 'Mute devotional ambience' : 'Play devotional ambience'}
      aria-pressed={playing}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/65 bg-[#3d0b10]/92 backdrop-blur-md px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f0d78c] shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:bg-[#5b1419] transition cursor-pointer"
      style={{ fontFamily: 'var(--font-royal)' }}
    >
      <span className={`inline-flex items-center gap-0.5 h-3.5 ${playing ? '' : 'opacity-65'}`} aria-hidden="true">
        <span className={`w-0.5 rounded-full bg-[#f3dc93] ${playing ? 'h-3 animate-pulse' : 'h-1.5'}`} />
        <span className={`w-0.5 rounded-full bg-[#f3dc93] ${playing ? 'h-3.5 animate-pulse [animation-delay:150ms]' : 'h-2.5'}`} />
        <span className={`w-0.5 rounded-full bg-[#f3dc93] ${playing ? 'h-2 animate-pulse [animation-delay:300ms]' : 'h-1.5'}`} />
      </span>
      <span className="hidden sm:inline">{playing ? 'Ambience On' : 'Ambience'}</span>
    </button>
  );
}
