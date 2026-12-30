import { useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig.js';
import { KalashMark, OmEmblem, OrnamentalDivider, ShankhaMark, SwastikEmblem, VinayakaEmblem } from './Ornaments.jsx';
import PetalCanvas from './PetalCanvas.jsx';

function CarvedDoorPanel({ side }) {
  const isLeft = side === 'left';

  return (
    <div
      className={`door-leaf ${isLeft ? 'door-leaf-left' : 'door-leaf-right'}`}
      aria-hidden="true"
    >
      {/* Inner recessed coffered border */}
      <div className="door-inner-frame">
        {/* Top carved arch relief */}
        <div className="door-carving-box h-[24%]">
          <svg viewBox="0 0 180 120" className="w-full h-full opacity-90" fill="none">
            <path
              d="M14 108V52C14 28 50 12 90 12C130 12 166 28 166 52V108"
              stroke="#D4AF37"
              strokeWidth="2.2"
              strokeOpacity="0.8"
            />
            <path
              d="M28 108V58C28 38 56 24 90 24C124 24 152 38 152 58V108"
              stroke="#F0D78C"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
            <circle cx="90" cy="64" r="18" stroke="#D4AF37" strokeWidth="1.6" fill="#D4AF37" fillOpacity="0.12" />
            <path
              d="M90 50C94 58 94 70 90 78C86 70 86 58 90 50Z"
              fill="#F0D78C"
              fillOpacity="0.7"
            />
            <path
              d="M76 64C84 60 96 60 104 64C96 68 84 68 76 64Z"
              fill="#D4AF37"
              fillOpacity="0.65"
            />
          </svg>
        </div>

        {/* Center medallion panel */}
        <div className="door-carving-box h-[38%] flex items-center justify-center">
          <svg viewBox="0 0 160 160" className="w-24 h-24 sm:w-32 sm:h-32 opacity-90" fill="none">
            <circle cx="80" cy="80" r="64" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.8" />
            <circle cx="80" cy="80" r="52" stroke="#F0D78C" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.7" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <ellipse
                key={angle}
                cx="80"
                cy="42"
                rx="10"
                ry="22"
                fill="#D4AF37"
                fillOpacity="0.18"
                stroke="#D4AF37"
                strokeWidth="1.3"
                transform={`rotate(${angle} 80 80)`}
              />
            ))}
            <circle cx="80" cy="80" r="14" fill="#5B1419" stroke="#F0D78C" strokeWidth="2" />
            <circle cx="80" cy="80" r="6" fill="#F0D78C" />
          </svg>
        </div>

        {/* Bottom coffered panel */}
        <div className="door-carving-box h-[24%] flex items-center justify-center">
          <svg viewBox="0 0 160 90" className="w-4/5 h-4/5 opacity-80" fill="none">
            <rect x="8" y="8" width="144" height="74" rx="6" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.75" />
            <rect x="18" y="18" width="124" height="54" rx="4" stroke="#F0D78C" strokeWidth="0.9" strokeOpacity="0.45" />
            <path d="M80 24L96 45L80 66L64 45L80 24Z" stroke="#D4AF37" strokeWidth="1.4" fill="#D4AF37" fillOpacity="0.14" />
          </svg>
        </div>

        {/* Brass door studs */}
        <div className="pointer-events-none absolute inset-x-3 top-2 flex justify-between">
          <span className="brass-stud" />
          <span className="brass-stud" />
          <span className="brass-stud" />
        </div>
        <div className="pointer-events-none absolute inset-x-3 bottom-2 flex justify-between">
          <span className="brass-stud" />
          <span className="brass-stud" />
          <span className="brass-stud" />
        </div>

        {/* Traditional brass door ring handle near meeting seam */}
        <div
          className={`door-handle ${isLeft ? 'right-4 sm:right-6' : 'left-4 sm:left-6'}`}
        >
          <span className="block w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-[#f0d78c] bg-gradient-to-br from-[#f3dc93] via-[#c79928] to-[#7c5c12] shadow-md" />
          <span className="-mt-1.5 block w-7 h-7 sm:w-8 sm:h-8 rounded-full border-[3px] border-[#e8c667] shadow-[0_6px_12px_rgba(0,0,0,0.65)]" />
        </div>
      </div>

      {/* Edge bevel thickness highlight */}
      <div
        className={`absolute inset-y-0 w-2 ${
          isLeft
            ? 'right-0 bg-gradient-to-l from-[#f0d78c]/45 via-[#8e6a1d]/30 to-transparent'
            : 'left-0 bg-gradient-to-r from-[#f0d78c]/45 via-[#8e6a1d]/30 to-transparent'
        }`}
      />
    </div>
  );
}

function BrassDiya({ className = '' }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`} aria-hidden="true">
      {/* Warm ambient glow */}
      <div className="diya-glow absolute -top-8 w-20 h-20 rounded-full pointer-events-none" />
      {/* Flame */}
      <div className="diya-flame relative w-3.5 h-6 sm:w-4 sm:h-7 rounded-full mb-[-2px]" />
      {/* Brass lamp base */}
      <svg viewBox="0 0 80 34" className="w-12 h-6 sm:w-16 sm:h-8">
        <path
          d="M6 12C14 26 26 30 40 30C54 30 66 26 74 12C60 15 20 15 6 12Z"
          fill="url(#brassGrad)"
          stroke="#F5DE9B"
          strokeWidth="1.2"
        />
        <ellipse cx="40" cy="11" rx="34" ry="5" fill="#4B1C12" stroke="#D4AF37" strokeWidth="1.2" />
        <ellipse cx="40" cy="11" rx="16" ry="2.2" fill="#E89D2C" fillOpacity="0.6" />
        <defs>
          <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3DC93" />
            <stop offset="50%" stopColor="#C4962A" />
            <stop offset="100%" stopColor="#6D4F11" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function MarigoldToranam() {
  const beads = Array.from({ length: 13 }, (_, idx) => idx);
  return (
    <div
      className="pointer-events-none absolute top-0 inset-x-0 z-20 flex justify-between px-1 sm:px-3 overflow-hidden"
      aria-hidden="true"
    >
      {beads.map((i) => {
        const drop = i % 2 === 0 ? 'h-9 sm:h-11' : 'h-6 sm:h-8';
        return (
          <div key={i} className="flex flex-col items-center">
            {/* Mango leaf (inline SVG avoids 13 CSS clip-path layers on mobile) */}
            <svg viewBox="0 0 20 24" className="w-4 sm:w-5 h-5 sm:h-6 shrink-0" aria-hidden="true">
              <path
                d="M1 0H19C18 11 14 19 10 23C6 19 2 11 1 0Z"
                fill="#265029"
                stroke="#5b8c4e"
                strokeWidth="0.7"
                strokeOpacity="0.45"
              />
            </svg>
            {/* Hanging marigold + jasmine garland */}
            <div className={`w-px ${drop} bg-[#d4af37]/60 relative flex flex-col items-center justify-end`}>
              <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-[#ffd466] to-[#d97a1e] shadow-md -mb-0.5" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#faf3e3] -mb-0.5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function PalaceDoors({
  isOpen,
  onOpenComplete,
  onOpenStart,
  replayKey = 0,
  extraBurstKey = 0,
}) {
  const [opening, setOpening] = useState(false);
  const [closing, setClosing] = useState(false);
  const [fading, setFading] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const timersRef = useRef([]);
  const prevReplayRef = useRef(replayKey);
  const { meta, muhurtham } = weddingConfig;

  useEffect(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // On Replay Doors, swing smoothly outward from the inward-open position back to shut
    if (replayKey > prevReplayRef.current && !prefersReduced) {
      prevReplayRef.current = replayKey;
      setOpening(false);
      setFading(false);
      setClosing(true);

      const doneClose = window.setTimeout(() => {
        setClosing(false);
      }, 1380);
      timersRef.current.push(doneClose);

      return () => {
        timersRef.current.forEach((id) => window.clearTimeout(id));
        timersRef.current = [];
      };
    }

    prevReplayRef.current = replayKey;
    setOpening(false);
    setClosing(false);
    setFading(false);

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [replayKey]);

  const handleOpen = () => {
    if (opening || closing || isOpen) return;
    setOpening(true);
    setBurstKey((prev) => prev + 1);
    onOpenStart?.();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const t = window.setTimeout(() => onOpenComplete?.(), 120);
      timersRef.current.push(t);
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      onOpenComplete?.();
    }, 1850);

    timersRef.current.push(fadeTimer, doneTimer);
  };

  if (isOpen) {
    return <PetalCanvas burstKey={burstKey + extraBurstKey} ambientCount={18} className="z-30" />;
  }

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden isolate transition-opacity duration-700 ease-out ${
        opening ? 'pointer-events-none' : ''
      } ${fading ? 'opacity-0' : 'opacity-100'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open Sri Sita Rama Kalyanam Wedding Invitation"
    >
      {/* Golden sanctuary light glowing behind the doors */}
      <div
        className={`absolute inset-0 z-0 transition-all duration-[1400ms] ease-out ${
          opening ? 'opacity-100 scale-105' : 'opacity-65 scale-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, #fff6d9 0%, #f3d27d 30%, #9d681c 64%, #3a0d11 100%)',
        }}
      />

      {/* Soft circular radiating sanctuary glow (paused while doors are shut to save mobile GPU) */}
      <div
        className={`sanctuary-rays z-0 transition-opacity duration-[1200ms] ${
          opening || closing ? 'is-active opacity-75' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* 3D Doorway Stage */}
      <div
        className={`door-stage relative z-10 w-full h-full flex items-center justify-center ${
          opening ? 'doors-open' : closing ? 'doors-closing' : ''
        }`}
      >
        {/* Outer ornate frame */}
        <div className="pointer-events-none absolute inset-0 border-[10px] sm:border-[18px] border-[#3a0a0e] shadow-[inset_0_0_0_2px_rgba(212,175,55,0.6),inset_0_0_60px_rgba(0,0,0,0.85)] z-20" />

        {/* Toranam along the top lintel */}
        <MarigoldToranam />

        {/* Left & Right 3D Swinging Doors */}
        <div className="door-pair relative w-full h-full flex">
          <CarvedDoorPanel side="left" />
          <CarvedDoorPanel side="right" />
        </div>

        {/* Glowing flanking brass diyas */}
        <div
          className={`pointer-events-none absolute bottom-5 sm:bottom-8 inset-x-6 sm:inset-x-16 z-30 flex items-end justify-between transition-opacity duration-700 ${
            opening ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <BrassDiya />
          <BrassDiya />
        </div>

        {/* Center Royal Seal & Call-to-Action */}
        <div
          className={`absolute inset-0 z-30 flex items-center justify-center p-5 transition-all duration-700 ${
            opening
              ? 'opacity-0 scale-115 -translate-y-4 pointer-events-none'
              : closing
              ? 'opacity-0 scale-95 pointer-events-none'
              : 'opacity-100 scale-100'
          }`}
        >
          <div className="royal-seal relative w-full max-w-md rounded-2xl px-6 py-7 sm:px-10 sm:py-8 text-center">
            <div className="absolute inset-2 rounded-xl border border-[#d4af37]/45 pointer-events-none" />

            {/* Auspicious Sacred Trio: Om • Lord Vinayaka • Swastik */}
            <div className="flex items-center justify-center gap-4 sm:gap-7">
              <OmEmblem
                color="#F2D480"
                className="w-11 h-11 sm:w-14 sm:h-14"
              />
              <VinayakaEmblem
                variant="gold"
                className="w-16 h-20 sm:w-20 sm:h-24"
              />
              <SwastikEmblem
                color="#F2D480"
                className="w-11 h-11 sm:w-14 sm:h-14"
              />
            </div>

            <div className="mt-1 flex items-center justify-center gap-2.5 sm:gap-3">
              <KalashMark className="w-5 h-6 sm:w-6 sm:h-7 shrink-0 opacity-90" color="#F0D78C" />
              <p
                className="text-base sm:text-xl text-[#f3dc93] tracking-wide"
                style={{ fontFamily: 'var(--font-sanskrit)' }}
              >
                {meta.sanskritInvocation}
              </p>
              <KalashMark className="w-5 h-6 sm:w-6 sm:h-7 shrink-0 opacity-90" color="#F0D78C" />
            </div>

            <h1
              className="mt-5 text-[1.75rem] sm:text-[2.35rem] font-bold gold-text leading-[1.18] tracking-wide"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block">Sri Sita Rama</span>
              <span className="block text-[1.5rem] sm:text-[2rem] tracking-[0.14em] mt-0.5">
                Kalyanam
              </span>
            </h1>

            <div className="my-5 flex items-center justify-center gap-2.5 max-w-[280px] mx-auto">
              <ShankhaMark className="w-5 h-3.5 shrink-0 opacity-80" color="#F0D78C" />
              <OrnamentalDivider light className="flex-1" />
              <ShankhaMark className="w-5 h-3.5 shrink-0 opacity-80" color="#F0D78C" flip />
            </div>

            <p className="text-xs sm:text-sm text-[#faf3e3]/85" style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums tabular-nums' }}>
              {muhurtham.displayDate} &nbsp;•&nbsp;{' '}
              <span className="whitespace-nowrap font-medium text-[0.93em]" style={{ fontFamily: 'var(--font-sans)' }}>
                {muhurtham.calendarDate}
              </span>
              <span className="block text-[11px] sm:text-xs text-[#f0d78c]/80 mt-0.5">
                {muhurtham.venueName}, Janakpur
              </span>
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="open-invite-btn mt-6 inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] cursor-pointer"
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              <span>Open Invitation</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <p className="mt-3 text-[11px] text-[#f0d78c]/65 tracking-wide">
              Tap to swing open the Mithila Palace Doors
            </p>
          </div>
        </div>
      </div>

      {/* Floating ambient petals + doorway burst */}
      <PetalCanvas burstKey={burstKey} ambientCount={24} className="z-40" />
    </div>
  );
}
