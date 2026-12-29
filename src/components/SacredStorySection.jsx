import { useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig.js';
import { CornerFiligree, OrnamentalDivider } from './Ornaments.jsx';

function ChapterEmblem({ id }) {
  const stroke = '#7A2128';
  const gold = '#C9A238';

  if (id === 'mithila-arrival') {
    // Carved Mithila Palace Gate silhouette
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
        <path d="M10 54V28C10 20 20 14 32 8C44 14 54 20 54 28V54" stroke={gold} strokeWidth="2" />
        <path d="M22 54V36C22 29 26.5 24 32 22C37.5 24 42 29 42 36V54" stroke={stroke} strokeWidth="1.8" fill={gold} fillOpacity="0.14" />
        <path d="M6 54H58" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="14" r="2.6" fill={gold} />
        <path d="M16 32V38M48 32V38" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'pushpa-vatika') {
    // Blooming Garden Lotus & Petals
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
        <path d="M32 14C37 24 38 35 32 46C26 35 27 24 32 14Z" stroke={stroke} strokeWidth="1.7" fill="#C96F7B" fillOpacity="0.22" />
        <path d="M32 46C22 40 16 30 16 20C24 23 29 33 32 46Z" stroke={gold} strokeWidth="1.6" fill="#C96F7B" fillOpacity="0.16" />
        <path d="M32 46C42 40 48 30 48 20C40 23 35 33 32 46Z" stroke={gold} strokeWidth="1.6" fill="#C96F7B" fillOpacity="0.16" />
        <path d="M14 48C22 54 42 54 50 48" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="14" cy="16" r="2" fill={gold} />
        <circle cx="50" cy="18" r="1.6" fill={gold} />
        <circle cx="32" cy="52" r="2" fill={gold} />
      </svg>
    );
  }

  if (id === 'shiva-dhanush') {
    // Sacred Bow of Pinaka with divine arrow gleam
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
        <path
          d="M18 10C10 22 10 42 18 54"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M18 10C28 18 32 25 32 32C32 39 28 46 18 54"
          stroke={gold}
          strokeWidth="1.4"
          strokeDasharray="2 3"
        />
        <line x1="18" y1="10" x2="18" y2="54" stroke={gold} strokeWidth="1.2" />
        <line x1="15" y1="32" x2="52" y2="32" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M46 27L54 32L46 37" stroke={gold} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="18" r="2" fill={gold} />
        <circle cx="44" cy="45" r="1.8" fill={gold} />
      </svg>
    );
  }

  // Mithila Kalyanam: Sacred Varmala / Eternal Rings & Flame
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
      <circle cx="25" cy="34" r="13" stroke={gold} strokeWidth="2" fill={gold} fillOpacity="0.12" />
      <circle cx="39" cy="34" r="13" stroke={stroke} strokeWidth="2" fill="#C96F7B" fillOpacity="0.12" />
      <path d="M32 10C35.5 16 36 20 32 24C28 20 28.5 16 32 10Z" fill="#D97A1E" stroke={gold} strokeWidth="1.2" />
      <path d="M20 53H44" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="34" r="2.6" fill={gold} />
    </svg>
  );
}

function StoryItem({ item, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.22 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] items-center gap-5 md:gap-8 story-reveal ${
        visible ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      {/* Left side card (alternates on desktop) */}
      <div className={`hidden md:block ${isEven ? '' : 'opacity-0 pointer-events-none select-none'}`} aria-hidden={!isEven}>
        {isEven && <StoryCard item={item} align="right" />}
      </div>

      {/* Center Chapter Medallion */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-[#d4af37] bg-[#5b1419] text-[#f3dc93] flex items-center justify-center shadow-[0_10px_25px_-8px_rgba(61,11,16,0.65)] ring-4 ring-[#faf3e3]">
          <span className="text-sm sm:text-base font-bold tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
            {item.chapter}
          </span>
        </div>
      </div>

      {/* Right side card (always shown on mobile; alternates on desktop) */}
      <div className="md:hidden">
        <StoryCard item={item} align="left" />
      </div>
      <div className={`hidden md:block ${!isEven ? '' : 'opacity-0 pointer-events-none select-none'}`} aria-hidden={isEven}>
        {!isEven && <StoryCard item={item} align="left" />}
      </div>
    </div>
  );
}

function StoryCard({ item, align = 'left' }) {
  const isRight = align === 'right';
  return (
    <article
      className={`story-card relative rounded-2xl border border-[#d4af37]/50 bg-[#faf3e3]/95 p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1 ${
        isRight ? 'md:text-right' : 'text-left'
      }`}
    >
      <CornerFiligree position={isRight ? 'tr' : 'tl'} color="#B58C24" className={`absolute top-2.5 w-7 h-7 opacity-65 ${isRight ? 'right-2.5' : 'left-2.5'}`} />

      <div className={`flex items-center gap-3.5 ${isRight ? 'md:flex-row-reverse' : 'flex-row'}`}>
        <div className="shrink-0 w-14 h-14 rounded-xl border border-[#d4af37]/40 bg-[#f2e5c7]/75 flex items-center justify-center">
          <ChapterEmblem id={item.id} />
        </div>
        <div>
          <p
            className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9c7a1f]"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            Chapter {item.chapter} • {item.subtitle}
          </p>
          <h3
            className="mt-1 text-xl sm:text-2xl font-bold text-[#5b1419]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item.title}
          </h3>
        </div>
      </div>

      <p
        className="mt-4 text-base sm:text-[17px] text-[#654a42] leading-relaxed"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {item.description}
      </p>
    </article>
  );
}

export default function SacredStorySection() {
  const { story } = weddingConfig;

  return (
    <section
      id="sacred-story"
      className="relative royal-surface py-20 sm:py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#9c7a1f] font-semibold"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            Written in the Stars
          </p>
          <h2
            className="mt-3 text-3xl sm:text-5xl font-bold text-[#5b1419] tracking-[0.03em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {/* Use matching sibling Cinzel for HE so both letters share clean straight serifs */}
            T<span style={{ fontFamily: 'var(--font-royal)' }}>HE</span> Sacred Journey
          </h2>
          <p
            className="mt-3 text-base sm:text-lg italic text-[#654a42]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Four timeless moments that brought the Prince of Ayodhya and the Princess of Mithila together.
          </p>
          <OrnamentalDivider className="max-w-xs mx-auto mt-6" />
        </div>

        {/* Vertical Timeline Spine + Chapters */}
        <div className="relative mt-14 sm:mt-16">
          {/* Connecting golden spine */}
          <div
            className="pointer-events-none absolute top-4 bottom-4 left-[1.45rem] sm:left-[1.7rem] md:left-1/2 md:-translate-x-1/2 w-[2px]"
            style={{
              background:
                'linear-gradient(180deg, transparent, #d4af37 8%, #b58c24 50%, #d4af37 92%, transparent)',
            }}
            aria-hidden="true"
          />

          <div className="space-y-9 sm:space-y-12">
            {story.map((item, index) => (
              <StoryItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <a
            href="#events"
            className="inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.26em] text-[#7a2128]/85 hover:text-[#5b1419] transition"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            <span>Muhurtham &amp; Events</span>
            <span className="hero-bounce inline-block text-base leading-none" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
