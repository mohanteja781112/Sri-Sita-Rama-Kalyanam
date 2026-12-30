import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig.js';
import { OrnamentalDivider } from './Ornaments.jsx';
import LotusDiyaFallback from './LotusDiyaFallback.jsx';

// Shared lazy loader so we can prefetch the JS chunk silently after doors open
// (zero GPU/WebGL work during prefetch) and mount WebGL cleanly before the footer enters view.
const loadLotusDiyaModule = () => import('./LotusDiya3D.jsx');
const LazyLotusDiya3D = lazy(loadLotusDiyaModule);

export default function ClosingFooter({ doorsOpen = false, onReplayDoors, onShowerFlowers }) {
  const footerRef = useRef(null);
  const { meta, closing, couple, muhurtham } = weddingConfig;

  const [load3D, setLoad3D] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [shareFeedback, setShareFeedback] = useState('');

  // Stage 1: Network-only prefetch of the Three.js JS bundle after doors open (0ms GPU freeze).
  // Stage 2: Delay WebGL initialization until EITHER the user starts scrolling past 120px
  // OR 2.2s after opening/refreshing (long after the Hero reveal & door swing finish),
  // so neither Open Invitation nor Refresh ever hits a 0.3–0.5s main-thread freeze.
  useEffect(() => {
    if (!doorsOpen) return;

    let cancelled = false;
    let started = false;

    const triggerMount = () => {
      if (cancelled || started) return;
      started = true;
      window.removeEventListener('scroll', onScroll);
      setLoad3D(true);
    };

    const onScroll = () => {
      if (window.scrollY > 120) {
        triggerMount();
      }
    };

    // Quietly fetch & cache the JS module right after opening (network-only, no WebGL yet)
    const prefetchTimer = window.setTimeout(() => {
      if (!cancelled) {
        loadLotusDiyaModule().catch(() => {});
      }
    }, 150);

    // Mount WebGL as soon as the guest scrolls downward (still ~3-4 screens above the footer)
    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.scrollY > 120) {
      triggerMount();
    }

    // Or gently warm up after the Hero reveal/refresh has completely settled
    const settleTimer = window.setTimeout(() => {
      if (cancelled || started) return;
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(triggerMount, { timeout: 1000 });
      } else {
        triggerMount();
      }
    }, 2200);

    return () => {
      cancelled = true;
      window.clearTimeout(prefetchTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [doorsOpen]);

  const handleFlowerShower = () => {
    setPulseKey((prev) => prev + 1);
    onShowerFlowers?.();
  };

  const handleShare = async () => {
    const shareData = {
      title: meta.siteTitle,
      text: `You are cordially invited to the celestial wedding of ${couple.groom.name} & ${couple.bride.name} on ${muhurtham.calendarDate} at ${muhurtham.venueName}, ${muhurtham.venueLocation}.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('Invitation link copied!');
    } catch {
      setShareFeedback('Ready to share this URL');
    }

    window.setTimeout(() => setShareFeedback(''), 2800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="blessings"
      ref={footerRef}
      className="relative min-h-[100svh] flex flex-col justify-center py-16 sm:py-20 px-4 sm:px-8 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 28% 50%, #721c22 0%, #4e1015 44%, #2c070a 100%)',
        color: 'var(--color-ivory)',
      }}
    >
      {/* Smooth seamless top fade matching EventsSection */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-28"
        style={{
          background: 'linear-gradient(180deg, rgba(52, 8, 12, 0.85) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top golden separation rule */}
      <div className="relative z-10 gold-rule max-w-6xl w-full mx-auto mb-12 sm:mb-14 opacity-70" />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] items-center gap-10 lg:gap-14">
        {/* Left: Spacious Floating 3D Golden Lotus & Pushpa Vrishti */}
        <div className="flex flex-col items-center text-center">
          <p
            className="text-[11px] uppercase tracking-[0.32em] text-[#f0d78c]/85 mb-2"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            Pushpa Vrishti
          </p>

          {/* Generous isolated 3D stage so rotating lotus never touches text */}
          <div className="relative w-full max-w-[460px] h-[320px] sm:h-[390px] overflow-hidden">
            {/* Soft warm halo directly behind the 3D lotus */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] rounded-full opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(240, 215, 140, 0.28) 0%, rgba(217, 122, 30, 0.09) 46%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            {/* Fallback stays cleanly beneath and crossfades out once frame 1 of 3D is painted */}
            <div
              className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                is3DReady ? 'opacity-0' : 'opacity-100'
              }`}
              aria-hidden={is3DReady}
            >
              <LotusDiyaFallback />
            </div>

            {load3D && (
              <div
                className={`relative w-full h-full transition-opacity duration-300 ${
                  is3DReady ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Suspense fallback={null}>
                  <LazyLotusDiya3D pulseKey={pulseKey} onReady={() => setIs3DReady(true)} />
                </Suspense>
              </div>
            )}
          </div>

          <p className="mt-4 text-xs text-[#f0d78c]/75 tracking-wide">
            Drag to rotate the 3D golden lotus &amp; glowing diya
          </p>

          <button
            type="button"
            onClick={handleFlowerShower}
            className="open-invite-btn mt-4 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            <span>Shower Flowers (Pushpa Vrishti)</span>
          </button>
        </div>

        {/* Right: Closing Shloka & Share Actions */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:border-l lg:border-[#d4af37]/30 lg:pl-14">
          <p
            className="text-2xl sm:text-3xl text-[#f3dc93] leading-relaxed"
            style={{ fontFamily: 'var(--font-sanskrit)' }}
          >
            {closing.sanskrit}
          </p>

          <p
            className="mt-3 max-w-lg text-base sm:text-lg italic text-[#faf3e3]/85 leading-relaxed"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {closing.translation}
          </p>

          <OrnamentalDivider light className="w-full max-w-xs my-7 mx-auto lg:mx-0" />

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="open-invite-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] cursor-pointer"
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 5.23 15.026 5.45 15.075 5.66L8.925 9.17C8.4 8.75 7.73 8.5 7 8.5C5.34315 8.5 4 9.84315 4 11.5C4 13.1569 5.34315 14.5 7 14.5C7.73 14.5 8.4 14.25 8.925 13.83L15.075 17.34C15.026 17.55 15 17.77 15 18C15 19.6569 16.3431 21 18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C17.27 15 16.6 15.25 16.075 15.67L9.925 12.16C9.974 11.95 10 11.73 10 11.5C10 11.27 9.974 11.05 9.925 10.84L16.075 7.33C16.6 7.75 17.27 8 18 8Z"
                  fill="currentColor"
                />
              </svg>
              <span>Share Invitation</span>
            </button>

            <button
              type="button"
              onClick={onReplayDoors}
              className="rounded-full border border-[#d4af37]/55 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0d78c] hover:bg-[#d4af37]/15 transition cursor-pointer"
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              Replay Doors
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="rounded-full border border-[#faf3e3]/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#faf3e3]/80 hover:border-[#d4af37]/55 hover:text-[#f0d78c] transition cursor-pointer"
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              Top ↑
            </button>
          </div>

          {shareFeedback && (
            <p className="mt-3 text-xs text-[#f0d78c] font-medium">{shareFeedback}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
