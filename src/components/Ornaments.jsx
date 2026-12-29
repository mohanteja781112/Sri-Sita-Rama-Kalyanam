export function VinayakaEmblem({ variant = 'gold', className = 'w-14 h-16', alt = 'Lord Vinayaka' }) {
  const src = variant === 'maroon' ? '/icons/vinayaka-maroon.webp' : '/icons/vinayaka-gold.webp';
  return (
    <img
      src={src}
      alt={alt}
      width={210}
      height={320}
      decoding="async"
      className={`object-contain select-none pointer-events-none ${className}`}
    />
  );
}

export function OmEmblem({ className = 'w-10 h-10 sm:w-12 sm:h-12', color = '#F2D480' }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const isMaroon = color.toLowerCase().includes('731a20') || color.toLowerCase().includes('5b1419');
  const omSrc = isMaroon ? '/icons/om-maroon.webp' : '/icons/om-gold.webp';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none pointer-events-none shrink-0 ${className}`}
      role="img"
      aria-label="Om symbol"
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Matching fine temple halo scalloped border */}
        <circle cx="40" cy="40" r="31" stroke={color} strokeWidth="1.2" strokeOpacity="0.82" />
        {petals.map((angle) => (
          <path
            key={angle}
            d="M40 4.5C41.8 7 42 8.8 40 9.5C38 8.8 38.2 7 40 4.5Z"
            stroke={color}
            strokeWidth="0.85"
            strokeOpacity="0.7"
            transform={`rotate(${angle} 40 40)`}
          />
        ))}
      </svg>
      <img
        src={omSrc}
        alt=""
        width={240}
        height={240}
        decoding="async"
        className="absolute w-[54%] h-[54%] object-contain"
      />
    </div>
  );
}

export function SwastikEmblem({ className = 'w-10 h-10 sm:w-12 sm:h-12', color = '#F2D480' }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const quarters = [0, 90, 180, 270];
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none pointer-events-none shrink-0 ${className}`}
      role="img"
      aria-label="Auspicious Swastik symbol"
    >
      {/* Matching fine temple halo scalloped border */}
      <circle cx="40" cy="40" r="31" stroke={color} strokeWidth="1.2" strokeOpacity="0.82" />
      {petals.map((angle) => (
        <path
          key={angle}
          d="M40 4.5C41.8 7 42 8.8 40 9.5C38 8.8 38.2 7 40 4.5Z"
          stroke={color}
          strokeWidth="0.85"
          strokeOpacity="0.7"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}

      {/* Bold filled calligraphic Hindu wedding Swastik matched to Om optical size, weight & color */}
      <g transform="translate(40 40) scale(0.88) translate(-40 -40)" fill={color}>
        {quarters.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 40 40)`}>
            <path
              d="M37.6 40 V24.8 C37.6 23.0 38.6 22.2 40.4 22.2 H49.4 C52.2 22.2 54.5 21.4 56.6 19.8 C55.3 23.9 52.8 26.8 48.8 26.8 H42.4 V40 Z"
              fill={color}
            />
            <circle cx="49.2" cy="32.2" r="2.55" fill={color} />
          </g>
        ))}
        <rect x="37.6" y="37.6" width="4.8" height="4.8" fill={color} />
      </g>
    </svg>
  );
}

export function KalashMark({ className = 'w-6 h-7', color = '#D4AF37' }) {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mango leaves */}
      <path
        d="M24 21C16 20 10 15 8 9C15 10 20 14 24 21Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 21C32 20 38 15 40 9C33 10 28 14 24 21Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 21C13 23 8 20 6 16C12 15 18 17 24 21Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.3"
      />
      <path
        d="M24 21C35 23 40 20 42 16C36 15 30 17 24 21Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.3"
      />
      {/* Sacred Coconut */}
      <path
        d="M17 21C17 13.5 20.2 8 24 6.5C27.8 8 31 13.5 31 21"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="1.7"
      />
      {/* Rim */}
      <path d="M15 22H33" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
      {/* Kalash pot body */}
      <path
        d="M17 22C17 25 14 27 12.5 31.5C10.5 37.5 13 46 20 49.5H28C35 46 37.5 37.5 35.5 31.5C34 27 31 25 31 22"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Decorative band & center tilak dot */}
      <path d="M13 36C18 39 30 39 35 36" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
      <circle cx="24" cy="31" r="2.2" fill={color} />
      {/* Base */}
      <path d="M16 52H32" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ShankhaMark({ className = 'w-7 h-5', color = '#D4AF37', flip = false }) {
  return (
    <svg
      viewBox="0 0 56 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path
        d="M6 18C12 10 24 6 36 10C43 12.5 48 15.5 51 18C48 20.5 43 23.5 36 26C24 30 12 26 6 18Z"
        fill={color}
        fillOpacity="0.16"
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M18 11C15 15.5 15 20.5 18 25" stroke={color} strokeWidth="1.3" strokeOpacity="0.8" />
      <path d="M27 9.5C24 15 24 21 27 26.5" stroke={color} strokeWidth="1.3" strokeOpacity="0.8" />
      <path d="M36 11C34 15.5 34 20.5 36 25" stroke={color} strokeWidth="1.3" strokeOpacity="0.75" />
      <circle cx="44" cy="18" r="1.8" fill={color} />
    </svg>
  );
}

export function LotusMark({ className = 'w-12 h-8', color = '#D4AF37' }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 10C65 22 68 34 60 52C52 34 55 22 60 10Z"
        stroke={color}
        strokeWidth="2"
        fill={color}
        fillOpacity="0.16"
      />
      <path
        d="M60 52C48 44 39 30 37 18C48 22 55 34 60 52Z"
        stroke={color}
        strokeWidth="1.8"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M60 52C72 44 81 30 83 18C72 22 65 34 60 52Z"
        stroke={color}
        strokeWidth="1.8"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M60 52C41 50 26 42 18 30C32 30 47 37 60 52Z"
        stroke={color}
        strokeWidth="1.6"
        fill={color}
        fillOpacity="0.09"
      />
      <path
        d="M60 52C79 50 94 42 102 30C88 30 73 37 60 52Z"
        stroke={color}
        strokeWidth="1.6"
        fill={color}
        fillOpacity="0.09"
      />
      <path
        d="M28 58C44 63 76 63 92 58"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      <circle cx="60" cy="58" r="2.6" fill={color} />
    </svg>
  );
}

export function OrnamentalDivider({ className = 'w-full max-w-xs mx-auto', light = false }) {
  const stroke = light ? '#F0D78C' : '#B58C24';
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"
          stroke={stroke}
          strokeWidth="1.4"
          fill={stroke}
          fillOpacity="0.22"
        />
      </svg>
      <div
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, ${stroke}, transparent)`,
        }}
      />
    </div>
  );
}

export function CornerFiligree({ position = 'tl', color = '#D4AF37', className = 'w-12 h-12' }) {
  const transforms = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <path d="M4 60V12C4 7.58 7.58 4 12 4H60" stroke={color} strokeWidth="2" />
      <path d="M11 46V16C11 13.24 13.24 11 16 11H46" stroke={color} strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="14" cy="14" r="3" fill={color} fillOpacity="0.85" />
      <path d="M4 26C10 26 14 22 14 16" stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
      <path d="M26 4C26 10 22 14 16 14" stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
    </svg>
  );
}
