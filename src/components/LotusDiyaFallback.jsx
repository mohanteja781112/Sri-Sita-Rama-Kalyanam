export default function LotusDiyaFallback({ pulse = false, message = '' }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 select-none">
      <div
        className={`relative flex flex-col items-center justify-center transition-transform duration-500 ${
          pulse ? 'scale-105' : 'scale-100'
        }`}
      >
        <div
          className="absolute -top-8 w-36 h-36 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,214,102,0.45) 0%, rgba(217,122,30,0.16) 45%, transparent 72%)',
          }}
        />

        {/* Flame */}
        <div className="diya-flame relative w-5 h-9 rounded-full -mb-2 z-10" />

        {/* Layered Lotus & Brass Bowl SVG */}
        <svg viewBox="0 0 220 130" className="w-52 h-32 drop-shadow-[0_14px_24px_rgba(61,11,16,0.32)]" fill="none">
          {/* Outer lotus petals */}
          <path d="M110 104C68 96 34 72 18 42C54 44 84 64 110 104Z" fill="#B64B5E" stroke="#F0D78C" strokeWidth="1.5" />
          <path d="M110 104C152 96 186 72 202 42C166 44 136 64 110 104Z" fill="#B64B5E" stroke="#F0D78C" strokeWidth="1.5" />
          {/* Mid lotus petals */}
          <path d="M110 104C74 82 54 50 56 18C84 34 100 66 110 104Z" fill="#D47482" stroke="#F5DE9B" strokeWidth="1.6" />
          <path d="M110 104C146 82 166 50 164 18C136 34 120 66 110 104Z" fill="#D47482" stroke="#F5DE9B" strokeWidth="1.6" />
          {/* Inner gilded petals */}
          <path d="M110 22C126 48 128 76 110 104C92 76 94 48 110 22Z" fill="#E8C25D" stroke="#FFF2C2" strokeWidth="1.5" />
          {/* Brass pedestal */}
          <ellipse cx="110" cy="108" rx="64" ry="12" fill="url(#lotusBrassFallback)" stroke="#F3DC93" strokeWidth="1.6" />
          <defs>
            <linearGradient id="lotusBrassFallback" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7B5611" />
              <stop offset="50%" stopColor="#F0D78C" />
              <stop offset="100%" stopColor="#7B5611" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {message && (
        <p className="mt-2 text-xs text-[#f0d78c]/75 tracking-wide">{message}</p>
      )}
    </div>
  );
}
