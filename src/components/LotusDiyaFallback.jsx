export default function LotusDiyaFallback({ pulse = false, message = '' }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center select-none pointer-events-none">
      <img
        src="/icons/lotus-poster.webp"
        alt="Golden Lotus and Diya"
        width={920}
        height={780}
        decoding="async"
        className={`w-full h-full object-contain transition-transform duration-500 ${
          pulse ? 'scale-105' : 'scale-100'
        }`}
      />
      {message && (
        <p className="absolute bottom-2 text-xs text-[#f0d78c]/75 tracking-wide">{message}</p>
      )}
    </div>
  );
}
