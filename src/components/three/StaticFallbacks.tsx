export function HeroBridgeFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <svg
        viewBox="0 0 640 360"
        className="w-full max-w-2xl drop-shadow-[0_24px_48px_rgba(10,41,31,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Corporate Bridge architectural emblem"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A8874C" />
            <stop offset="50%" stopColor="#E5D2AA" />
            <stop offset="100%" stopColor="#C9A96E" />
          </linearGradient>
          <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0A291F" />
            <stop offset="50%" stopColor="#16523E" />
            <stop offset="100%" stopColor="#0F3D2E" />
          </linearGradient>
        </defs>
        {/* Parabolic Gold Arches */}
        <path
          d="M 80 230 Q 320 40 560 230"
          stroke="url(#goldGrad)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 105 235 Q 320 65 535 235"
          stroke="url(#goldGrad)"
          strokeWidth="4"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
        {/* Suspension Cables */}
        {[160, 210, 265, 320, 375, 430, 480].map((x) => {
          const t = (x - 320) / 240;
          const archY = 230 - 190 * (1 - t * t) * 0.72;
          return (
            <line
              key={x}
              x1={x}
              y1={archY}
              x2={x}
              y2={215}
              stroke="#C9A96E"
              strokeWidth="1.5"
              strokeOpacity="0.75"
            />
          );
        })}
        {/* Emerald Glass Deck */}
        <path
          d="M 45 228 Q 320 198 595 228 L 585 244 Q 320 216 55 244 Z"
          fill="url(#emeraldGrad)"
        />
        <path d="M 45 228 Q 320 198 595 228" stroke="url(#goldGrad)" strokeWidth="3" />
        {/* Piers */}
        <rect x="70" y="238" width="26" height="32" rx="2" fill="#0F3D2E" />
        <rect x="544" y="238" width="26" height="32" rx="2" fill="#0F3D2E" />
      </svg>
    </div>
  );
}

export function SculptureFallback({ label = 'Architectural Sculpture' }: { label?: string }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-6" aria-label={label}>
      <svg viewBox="0 0 240 240" className="w-48 h-48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="120" cy="120" r="88" stroke="#C9A96E" strokeWidth="1.5" strokeDasharray="4 4" />
        <polygon points="120,38 190,120 120,202 50,120" fill="#0F3D2E" fillOpacity="0.9" stroke="#C9A96E" strokeWidth="2.5" />
        <ellipse cx="120" cy="120" rx="76" ry="26" transform="rotate(-24 120 120)" stroke="#D8BE8B" strokeWidth="2" />
      </svg>
    </div>
  );
}
