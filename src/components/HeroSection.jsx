import { useEffect, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig.js';
import { KalashMark, LotusMark, OmEmblem, OrnamentalDivider, SwastikEmblem, VinayakaEmblem } from './Ornaments.jsx';

function HaloMandala() {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 420 420"
      className="w-full h-full mandala-spin"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="210" cy="210" r="196" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.32" />
      <circle cx="210" cy="210" r="176" stroke="#D4AF37" strokeWidth="0.9" strokeDasharray="4 6" strokeOpacity="0.4" />
      <circle cx="210" cy="210" r="142" stroke="#B58C24" strokeWidth="1.2" strokeOpacity="0.28" />
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 210 210)`}>
          <path
            d="M210 28C222 64 224 96 210 124C196 96 198 64 210 28Z"
            fill="#D4AF37"
            fillOpacity="0.09"
            stroke="#D4AF37"
            strokeWidth="0.9"
            strokeOpacity="0.42"
          />
          <circle cx="210" cy="18" r="2.2" fill="#D4AF37" fillOpacity="0.55" />
        </g>
      ))}
      <circle cx="210" cy="210" r="88" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.38" />
    </svg>
  );
}

function TempleArchFrame() {
  return (
    <svg
      viewBox="0 0 1000 720"
      className="pointer-events-none absolute inset-0 w-full h-full"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {/* Wide, graceful scalloped royal arch framing well outside all text */}
      <path
        d="M20 704V140C20 82 70 46 150 32C260 12 365 10 500 10C635 10 740 12 850 32C930 46 980 82 980 140V704"
        stroke="#D4AF37"
        strokeWidth="2.2"
        strokeOpacity="0.55"
      />
      <path
        d="M36 692V146C36 96 82 62 158 48C266 28 368 24 500 24C632 24 734 28 842 48C918 62 964 96 964 146V692"
        stroke="#B58C24"
        strokeWidth="1.1"
        strokeOpacity="0.38"
      />
    </svg>
  );
}

export default function HeroSection({ isRevealed, onReplayDoors }) {
  const [scrollY, setScrollY] = useState(0);
  const { meta, couple, muhurtham } = weddingConfig;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 600));
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const revealClass = isRevealed
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 translate-y-5';

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] sm:h-[100svh] sm:min-h-[600px] overflow-hidden flex flex-col royal-surface"
    >
      {/* Compact top royal bar */}
      <header className="relative z-20 shrink-0 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-3 sm:pt-4 pb-1 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <LotusMark className="w-7 h-5" color="#9C7A1F" />
          <span
            className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#5b1419]"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            Sita Rama Kalyanam
          </span>
        </div>

        <button
          type="button"
          onClick={onReplayDoors}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#5b1419]/25 bg-[#faf3e3]/90 backdrop-blur-sm px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5b1419] hover:bg-[#5b1419] hover:text-[#faf3e3] transition cursor-pointer shadow-sm"
          style={{ fontFamily: 'var(--font-royal)' }}
        >
          <span>Replay Doors</span>
        </button>
      </header>

      {/* Main Single-Viewport Hero Stage */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-6 pt-2 pb-4 sm:pb-6">
        {/* Soft warm radial glow */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 w-[780px] max-w-[130vw] h-[460px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(212, 175, 55, 0.24) 0%, rgba(217, 122, 30, 0.08) 42%, transparent 72%)',
            transform: `translate(-50%, ${scrollY * 0.12}px)`,
          }}
          aria-hidden="true"
        />

        {/* Rotating Halo Mandala with subtle scroll parallax */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] opacity-80"
          style={{
            transform: `translate(-50%, calc(-50% + ${scrollY * 0.15}px))`,
          }}
          aria-hidden="true"
        >
          <HaloMandala />
        </div>

        {/* Arched Sanctuary Card — sized to fit cleanly inside one screen */}
        <div
          className={`relative z-10 w-full max-w-3xl max-h-full rounded-t-[2.75rem] sm:rounded-t-[4.25rem] rounded-b-2xl sm:rounded-b-3xl bg-[#faf3e3]/88 backdrop-blur-[2px] border border-[#d4af37]/45 px-5 sm:px-12 pt-8 sm:pt-10 pb-5 sm:pb-7 text-center shadow-[0_24px_60px_-26px_rgba(61,11,16,0.34)] transition-all duration-[850ms] ease-out ${revealClass}`}
        >
          <TempleArchFrame />

          <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center justify-center gap-2 sm:gap-2.5">
              <KalashMark className="w-4 h-5 sm:w-5 sm:h-6 shrink-0 opacity-85" color="#B58C24" />
              <p
                className="text-base sm:text-xl text-[#7a2128]"
                style={{ fontFamily: 'var(--font-sanskrit)' }}
              >
                {meta.sanskritInvocation}
              </p>
              <KalashMark className="w-4 h-5 sm:w-5 sm:h-6 shrink-0 opacity-85" color="#B58C24" />
            </div>
            <p
              className="mt-0.5 text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#9c7a1f]"
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              {meta.subInvocation} &nbsp;•&nbsp; {meta.tagline}
            </p>

            <div className="flex items-center justify-center gap-3.5 sm:gap-5 my-1.5 sm:my-2">
              <OmEmblem color="#731A20" className="w-9 h-9 sm:w-11 sm:h-11 opacity-90" />
              <VinayakaEmblem
                variant="maroon"
                className="w-11 h-14 sm:w-14 sm:h-16 opacity-95"
              />
              <SwastikEmblem color="#731A20" className="w-9 h-9 sm:w-11 sm:h-11 opacity-90" />
            </div>

            <p
              className="text-sm sm:text-base italic text-[#654a42] max-w-lg leading-snug"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              With the grace of the Almighty and the blessings of revered sages{' '}
              <span
                className="not-italic font-normal text-[0.92em]"
                style={{ fontFamily: 'var(--font-royal), Georgia, serif' }}
              >
                &amp;
              </span>{' '}
              ancestors, we joyfully invite you to witness the celestial union of
            </p>

            {/* Primary Divine Couple Title */}
            <h1
              className="mt-3 sm:mt-4 font-bold text-[#5b1419] leading-[1.08] tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 4.4vw, 3.35rem)',
              }}
            >
              <span className="block">{couple.groom.name}</span>
              <span
                className="my-1 sm:my-1.5 flex items-center justify-center gap-3 text-2xl sm:text-3xl font-medium text-[#9c7a1f] leading-none"
                style={{ fontFamily: 'var(--font-royal), Georgia, serif' }}
              >
                <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#c9a238]" aria-hidden="true" />
                <span>&amp;</span>
                <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#c9a238]" aria-hidden="true" />
              </span>
              <span className="block">{couple.bride.name}</span>
            </h1>

            <OrnamentalDivider className="max-w-[240px] my-3.5 sm:my-4" />

            {/* Auspicious Muhurtham Highlight Strip */}
            <div className="w-full max-w-xl rounded-xl border border-[#d4af37]/45 bg-[#f2e5c7]/70 px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-inner">
              <p
                className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#9c7a1f] font-semibold"
                style={{ fontFamily: 'var(--font-royal)' }}
              >
                {muhurtham.gregorianLabel}
              </p>
              <p
                className="mt-1 text-lg sm:text-xl font-semibold text-[#5b1419] leading-snug"
                style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums tabular-nums' }}
              >
                {muhurtham.displayDate} &nbsp;•&nbsp;{' '}
                <span
                  className="whitespace-nowrap font-semibold text-[0.92em] tracking-wide"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {muhurtham.calendarDate}
                </span>
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#7a2128] whitespace-nowrap">
                {muhurtham.time}
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs text-[#654a42]">
                {muhurtham.venueName}, {muhurtham.venueLocation}
              </p>
            </div>

            {/* Subtle anchor CTA */}
            <a
              href="#royal-families"
              className="mt-4 sm:mt-5 inline-flex flex-col items-center gap-0.5 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#7a2128]/85 hover:text-[#5b1419] transition"
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              <span>Royal Families</span>
              <span className="hero-bounce inline-block text-base leading-none" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
