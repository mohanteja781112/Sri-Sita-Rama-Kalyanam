import { weddingConfig } from '../data/weddingConfig.js';
import { CornerFiligree, KalashMark, OrnamentalDivider, ShankhaMark } from './Ornaments.jsx';

function FamilyCrestCard({ roleLabel, name, epithet, parents, house }) {
  return (
    <article className="family-card relative rounded-2xl border border-[#d4af37]/50 bg-[#faf3e3] p-7 sm:p-9 text-center transition-transform duration-300 hover:-translate-y-1">
      <CornerFiligree position="tl" color="#B58C24" className="absolute top-2.5 left-2.5 w-8 h-8 opacity-75" />
      <CornerFiligree position="tr" color="#B58C24" className="absolute top-2.5 right-2.5 w-8 h-8 opacity-75" />
      <CornerFiligree position="bl" color="#B58C24" className="absolute bottom-2.5 left-2.5 w-8 h-8 opacity-75" />
      <CornerFiligree position="br" color="#B58C24" className="absolute bottom-2.5 right-2.5 w-8 h-8 opacity-75" />

      <p
        className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9c7a1f]"
        style={{ fontFamily: 'var(--font-royal)' }}
      >
        {roleLabel}
      </p>

      <h3
        className="mt-3 text-2xl sm:text-3xl font-bold text-[#5b1419]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {name}
      </h3>

      <p
        className="mt-1.5 text-sm sm:text-base italic text-[#7a2128]"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {epithet}
      </p>

      <OrnamentalDivider className="max-w-[160px] mx-auto my-5" />

      <p className="text-[11px] uppercase tracking-[0.22em] text-[#654a42]/80">
        Beloved Child of
      </p>
      <p
        className="mt-1.5 text-lg sm:text-xl font-semibold text-[#2b1815]"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {parents}
      </p>
      <p className="mt-1 text-xs sm:text-sm text-[#9c7a1f] font-medium">
        {house}
      </p>
    </article>
  );
}

export default function RoyalFamiliesSection() {
  const { couple } = weddingConfig;

  return (
    <section
      id="royal-families"
      className="relative temple-surface py-20 sm:py-24 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle decorative gold bands */}
      <div className="gold-rule max-w-4xl mx-auto mb-12 opacity-65" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2.5">
          <ShankhaMark className="w-5 h-3.5 opacity-80" color="#F0D78C" />
          <p
            className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#f0d78c]/85"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            Sacred Union of Two Royal Houses
          </p>
          <ShankhaMark className="w-5 h-3.5 opacity-80" color="#F0D78C" flip />
        </div>

        <h2
          className="mt-3 text-3xl sm:text-4xl font-bold gold-text"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Ayodhya &amp; Mithila
        </h2>

        <p
          className="mt-4 max-w-2xl mx-auto text-base sm:text-lg italic text-[#faf3e3]/85 leading-relaxed"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Soliciting your gracious presence and heartfelt blessings as the illustrious houses of
          the Raghu Vamsha and the Videha Dynasty come together in eternal dharma and devotion.
        </p>

        {/* Two Royal Family Cards + Connecting Emblem */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-8">
          <FamilyCrestCard
            roleLabel="The Groom • Prince of Ayodhya"
            name={couple.groom.name}
            epithet={couple.groom.epithet}
            parents={couple.groom.parents}
            house={couple.groom.house}
          />

          <div className="flex flex-col items-center justify-center py-2" aria-hidden="true">
            <div className="hidden lg:block w-px h-10 bg-gradient-to-b from-transparent to-[#d4af37]/70" />
            <div className="w-16 h-16 rounded-full border border-[#d4af37]/65 bg-[#3d0b10]/85 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.22)]">
              <KalashMark className="w-8 h-9" color="#F0D78C" />
            </div>
            <div className="hidden lg:block w-px h-10 bg-gradient-to-b from-[#d4af37]/70 to-transparent" />
          </div>

          <FamilyCrestCard
            roleLabel="The Bride • Princess of Mithila"
            name={couple.bride.name}
            epithet={couple.bride.epithet}
            parents={couple.bride.parents}
            house={couple.bride.house}
          />
        </div>

        {/* Graceful anchor to the Sacred Story */}
        <a
          href="#sacred-story"
          className="mt-12 inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.26em] text-[#f0d78c]/85 hover:text-[#f3dc93] transition"
          style={{ fontFamily: 'var(--font-royal)' }}
        >
          <span>The Sacred Journey</span>
          <span className="hero-bounce inline-block text-base leading-none" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>

      <div className="gold-rule max-w-4xl mx-auto mt-12 opacity-65" />
    </section>
  );
}
