import { useEffect, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig.js';
import { CornerFiligree, LotusMark, OrnamentalDivider } from './Ornaments.jsx';

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { done: false, days, hours, minutes, seconds };
}

function downloadIcsInvite() {
  const { meta, muhurtham, couple } = weddingConfig;
  const start = new Date(muhurtham.countdownIso);
  const end = new Date(start.getTime() + 45 * 60 * 1000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sri Sita Rama Kalyanam//Royal Invitation//EN',
    'BEGIN:VEVENT',
    `UID:sita-rama-kalyanam-${start.getTime()}@mithila`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${meta.siteTitle} - ${couple.groom.name} & ${couple.bride.name}`,
    `DESCRIPTION:${muhurtham.gregorianLabel}. ${muhurtham.venueNote}`,
    `LOCATION:${muhurtham.venueName}, ${muhurtham.venueLocation}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sri-sita-rama-kalyanam.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function TiltEventCard({ event, isPrimary }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 7 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="tilt-perspective h-full">
      <article
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        className={`relative h-full rounded-2xl p-6 sm:p-7 text-left transition-transform duration-200 ease-out flex flex-col justify-between ${
          isPrimary
            ? 'bg-gradient-to-br from-[#faf3e3] via-[#f5e7c3] to-[#eed59d] border-2 border-[#f0d78c] text-[#2b1815] shadow-[0_24px_60px_-20px_rgba(212,175,55,0.45)]'
            : 'bg-[#faf3e3]/95 border border-[#d4af37]/50 text-[#2b1815] shadow-[0_18px_45px_-22px_rgba(0,0,0,0.55)]'
        }`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <CornerFiligree
          position="tr"
          color={isPrimary ? '#9C7A1F' : '#B58C24'}
          className="absolute top-2.5 right-2.5 w-7 h-7 opacity-75"
        />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                isPrimary
                  ? 'bg-[#5b1419] text-[#f3dc93]'
                  : 'bg-[#5b1419]/10 text-[#7a2128]'
              }`}
              style={{ fontFamily: 'var(--font-royal)' }}
            >
              {event.day}
            </span>
            {isPrimary && (
              <span
                className="inline-block rounded-full border border-[#9c7a1f]/50 bg-[#fff8e6] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9c7a1f]"
                style={{ fontFamily: 'var(--font-royal)' }}
              >
                Main Muhurtham
              </span>
            )}
          </div>

          <h3
            className="mt-4 text-xl sm:text-2xl font-bold text-[#5b1419] leading-snug"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {event.name}
          </h3>

          <p
            className="mt-3 text-base text-[#5a4139] leading-relaxed"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {event.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#d4af37]/35 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-semibold text-[#7a2128]">{event.time}</span>
          <span className="text-[#654a42] text-right">{event.place}</span>
        </div>
      </article>
    </div>
  );
}

export default function EventsSection() {
  const { muhurtham, events } = weddingConfig;
  const [countdown, setCountdown] = useState(() => getTimeRemaining(muhurtham.countdownIso));

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeRemaining(muhurtham.countdownIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [muhurtham.countdownIso]);

  const timeUnits = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="events"
      className="relative temple-surface py-20 sm:py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="gold-rule max-w-4xl mx-auto mb-12 opacity-60" />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#f0d78c]/85"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            Auspicious Schedule
          </p>
          <h2
            className="mt-3 text-3xl sm:text-5xl font-bold gold-text"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Muhurtham &amp; Celebrations
          </h2>
          <p
            className="mt-3 text-base sm:text-lg italic text-[#faf3e3]/85"
            style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums tabular-nums' }}
          >
            {muhurtham.gregorianLabel} • {muhurtham.displayDate} •{' '}
            <span className="not-italic font-medium text-[0.9em]" style={{ fontFamily: 'var(--font-sans)' }}>
              {muhurtham.calendarDate}
            </span>
          </p>
          <OrnamentalDivider light className="max-w-xs mx-auto mt-6" />
        </div>

        {/* Live Countdown */}
        <div className="mt-10 max-w-2xl mx-auto rounded-2xl border border-[#d4af37]/50 bg-[#3a0a0e]/75 backdrop-blur-sm px-5 py-6 sm:px-8 sm:py-7 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] text-center">
          <p
            className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#f0d78c]/80"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            {countdown.done ? 'Shubha Muhurtham Has Arrived' : 'Counting Down to the Sacred Muhurtham'}
          </p>

          <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-4">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl border border-[#d4af37]/35 bg-[#5b1419]/65 py-3 sm:py-4 px-2"
              >
                <span
                  className="block text-2xl sm:text-4xl font-bold gold-text tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {unit.value}
                </span>
                <span
                  className="mt-1 block text-[9px] sm:text-[11px] uppercase tracking-[0.2em] text-[#faf3e3]/75"
                  style={{ fontFamily: 'var(--font-royal)' }}
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className={event.id === 'muhurtham' ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <TiltEventCard event={event} isPrimary={event.id === 'muhurtham'} />
            </div>
          ))}

          {/* Venue Showcase Card filling the 6th grid slot cleanly */}
          <article className="relative rounded-2xl border border-[#d4af37]/60 bg-gradient-to-b from-[#4a1015] to-[#2e070a] p-6 sm:p-7 text-center flex flex-col items-center justify-between shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
            <CornerFiligree position="tl" className="absolute top-2.5 left-2.5 w-7 h-7 opacity-75" />
            <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5 w-7 h-7 opacity-75" />

            <div>
              <div className="w-12 h-12 mx-auto rounded-full border border-[#d4af37]/60 bg-[#5b1419] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#f0d78c]" fill="none" aria-hidden="true">
                  <path
                    d="M12 21C12 21 19 14.5 19 9.5C19 5.63 15.87 2.5 12 2.5C8.13 2.5 5 5.63 5 9.5C5 14.5 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="9.5" r="2.6" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>

              <p
                className="mt-4 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#f0d78c]/85"
                style={{ fontFamily: 'var(--font-royal)' }}
              >
                Sacred Venue
              </p>

              <h3
                className="mt-2 text-2xl font-bold gold-text"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {muhurtham.venueName}
              </h3>

              <p className="mt-1 text-sm font-medium text-[#faf3e3]/90">
                {muhurtham.venueLocation}
              </p>

              <p
                className="mt-3 text-base italic text-[#faf3e3]/75 leading-relaxed"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {muhurtham.venueNote}
              </p>
            </div>

            <div className="mt-6 w-full flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={downloadIcsInvite}
                className="flex-1 rounded-full bg-gradient-to-r from-[#f3dc93] via-[#d4af37] to-[#c4962a] px-4 py-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3a0a0e] hover:brightness-105 transition cursor-pointer"
                style={{ fontFamily: 'var(--font-royal)' }}
              >
                Add to Calendar
              </button>
              <a
                href="https://maps.google.com/?q=Janakpur+Dham+Nepal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full border border-[#d4af37]/60 px-4 py-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f0d78c] hover:bg-[#d4af37]/15 transition text-center"
                style={{ fontFamily: 'var(--font-royal)' }}
              >
                View Map
              </a>
            </div>
          </article>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#blessings"
            className="inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] text-[#f0d78c]/85 hover:text-[#f3dc93] transition"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            <LotusMark className="w-12 h-8 opacity-85" color="#F0D78C" />
            <span>Pushpa Vrishti &amp; Blessings</span>
            <span className="hero-bounce inline-block text-base leading-none" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>

      {/* Seamless golden divider flows straight into the 3D Lotus closing footer */}
    </section>
  );
}
