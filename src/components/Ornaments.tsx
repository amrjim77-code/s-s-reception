import React from 'react';

/** Minimal Islamic 8-point geometric star medallion */
export const StarMedallion: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="16" y="16" width="32" height="32" stroke="currentColor" strokeWidth="1.2" />
    <rect
      x="16"
      y="16"
      width="32"
      height="32"
      transform="rotate(45 32 32)"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="32" cy="32" r="4.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="32" cy="32" r="1.4" fill="currentColor" />
  </svg>
);

/** Fine hairline divider with centered Islamic star */
export const GoldDivider: React.FC<{
  className?: string;
  tone?: 'gold' | 'light' | 'wine';
}> = ({ className = '', tone = 'gold' }) => {
  const color =
    tone === 'light'
      ? 'text-[#ebd3a2]/85'
      : tone === 'wine'
        ? 'text-[#5b1220]'
        : 'text-[#8c6931]';
  const line =
    tone === 'light'
      ? 'bg-[#ebd3a2]/35'
      : tone === 'wine'
        ? 'bg-[#5b1220]/30'
        : 'bg-[#8c6931]/35';

  return (
    <div className={`flex items-center justify-center gap-4 ${color} ${className}`} aria-hidden="true">
      <span className={`h-px w-14 sm:w-24 ${line}`} />
      <StarMedallion className="w-4 h-4 shrink-0" />
      <span className={`h-px w-14 sm:w-24 ${line}`} />
    </div>
  );
};

/** Delicate serif-calligraphic SS monogram */
export const MonogramMark: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 120 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="SS monogram"
  >
    {/* Left calligraphic S */}
    <path
      d="M56 23c-10-4-23 1-24 11-1 9 11 12 18 17 7 5 9 14 2 21-8 7-22 5-28-3"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right intertwined calligraphic S */}
    <path
      d="M89 29c-10-4-23 1-24 11-1 9 11 12 18 17 7 5 9 14 2 21-8 7-22 5-28-3"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle serif terminal dots */}
    <circle cx="56" cy="23" r="1.4" fill="currentColor" />
    <circle cx="89" cy="29" r="1.4" fill="currentColor" />
  </svg>
);

/** Debossed champagne-gold S | S wax seal monogram */
export const WaxSealMonogram: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="40" cy="40" r="32" stroke="#fff2cf" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="40" cy="40" r="28" stroke="#422d0b" strokeOpacity="0.55" strokeWidth="1.2" />
    <text
      x="22"
      y="49"
      textAnchor="middle"
      fill="#3c2608"
      fillOpacity="0.88"
      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '28px', fontWeight: 600 }}
    >
      S
    </text>
    <line x1="40" y1="22" x2="40" y2="58" stroke="#3c2608" strokeOpacity="0.72" strokeWidth="1.25" />
    <text
      x="58"
      y="49"
      textAnchor="middle"
      fill="#3c2608"
      fillOpacity="0.88"
      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '28px', fontWeight: 600 }}
    >
      S
    </text>
  </svg>
);

/** Delicate champagne-cream plume feather tucked beneath the wax seal */
export const SilkFeather: React.FC<{ className?: string }> = ({ className = 'w-20 h-12' }) => (
  <svg
    viewBox="0 0 120 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="featherGlow" cx="55%" cy="48%" r="55%">
        <stop offset="0%" stopColor="#fff7e6" stopOpacity="0.95" />
        <stop offset="55%" stopColor="#eed8b0" stopOpacity="0.76" />
        <stop offset="100%" stopColor="#d8b67b" stopOpacity="0" />
      </radialGradient>
      <filter id="featherBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
    </defs>
    <ellipse cx="62" cy="36" rx="44" ry="20" transform="rotate(-18 62 36)" fill="url(#featherGlow)" filter="url(#featherBlur)" />
    <g stroke="#fff5df" strokeOpacity="0.88" strokeLinecap="round">
      <path d="M22 50 C46 42, 74 28, 102 16" strokeWidth="1" />
      <path d="M36 44 C48 26, 62 20, 74 16" strokeWidth="0.7" />
      <path d="M48 40 C58 24, 72 17, 86 13" strokeWidth="0.65" />
      <path d="M60 35 C70 22, 82 15, 95 11" strokeWidth="0.55" />
      <path d="M42 44 C56 46, 70 43, 82 36" strokeWidth="0.65" />
      <path d="M56 38 C70 39, 82 34, 94 26" strokeWidth="0.55" />
    </g>
  </svg>
);

/** Refined intersecting champagne-gold foil corner arcs inspired by the royal stationery theme */
export const SweepingCornerArcs: React.FC<{
  className?: string;
  strokeColor?: string;
}> = ({ className = '', strokeColor = '#ebd3a2' }) => (
  <svg
    viewBox="0 0 1440 900"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    {/* Top-right sweeping crescent arcs */}
    <path
      d="M1120 -40 C1140 160, 1270 280, 1480 290"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeOpacity="0.46"
    />
    <path
      d="M1230 -40 C1235 120, 1340 205, 1480 212"
      stroke={strokeColor}
      strokeWidth="0.85"
      strokeOpacity="0.28"
    />
    {/* Bottom-left sweeping intersecting arcs */}
    <path
      d="M-40 610 C150 645, 250 755, 275 940"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeOpacity="0.46"
    />
    <path
      d="M-40 760 C95 725, 185 620, 210 500"
      stroke={strokeColor}
      strokeWidth="0.95"
      strokeOpacity="0.34"
    />
  </svg>
);

/** Refined large architectural Islamic geometric arch lattice for hero & gallery */
export const GeometricLatticeBackdrop: React.FC<{
  className?: string;
  strokeColor?: string;
}> = ({ className = '', strokeColor = '#ebd3a2' }) => (
  <svg
    viewBox="0 0 600 600"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke={strokeColor} strokeWidth="0.65" strokeOpacity="0.22">
      <circle cx="300" cy="300" r="240" />
      <circle cx="300" cy="300" r="196" strokeDasharray="3 5" />
      <rect x="130" y="130" width="340" height="340" />
      <rect x="130" y="130" width="340" height="340" transform="rotate(45 300 300)" />
      <rect x="190" y="190" width="220" height="220" transform="rotate(22.5 300 300)" />
      <rect x="190" y="190" width="220" height="220" transform="rotate(-22.5 300 300)" />
      <circle cx="300" cy="300" r="110" />
      <circle cx="300" cy="300" r="64" strokeOpacity="0.16" />
    </g>
  </svg>
);

/** Subtle pointed Islamic arch frame ornament */
export const ArchOutline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 540"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M12 532V196C12 108 112 46 200 10C288 46 388 108 388 196V532H12Z"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <path
      d="M22 522V200C22 119 116 61 200 26C284 61 378 119 378 200V522H22Z"
      stroke="currentColor"
      strokeWidth="0.45"
      strokeOpacity="0.55"
    />
  </svg>
);

interface StarPoint {
  id: number;
  left: string;
  top: string;
  size: number;
  isSparkle: boolean;
  duration: string;
  delay: string;
  minOpacity: number;
  maxOpacity: number;
}

const STAR_FIELD: StarPoint[] = Array.from({ length: 34 }, (_, i) => {
  const isSparkle = i % 4 === 0;
  return {
    id: i,
    left: `${(i * 29 + 7) % 94 + 3}%`,
    top: `${(i * 19 + 5) % 90 + 4}%`,
    size: isSparkle ? 10 + (i % 3) * 4 : 2 + (i % 3) * 1.1,
    isSparkle,
    duration: `${3.2 + (i % 6) * 0.75}s`,
    delay: `${((i * 0.65) % 4.5).toFixed(2)}s`,
    minOpacity: isSparkle ? 0.28 : 0.18,
    maxOpacity: isSparkle ? 0.96 : 0.88,
  };
});

/** Softly twinkling, glowing champagne-gold stars for wine-silk backdrops */
export const GlowingStars: React.FC<{ className?: string; count?: number }> = ({
  className = '',
  count = 34,
}) => {
  const stars = count >= STAR_FIELD.length ? STAR_FIELD : STAR_FIELD.slice(0, count);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {stars.map((star) =>
        star.isSparkle ? (
          <svg
            key={star.id}
            viewBox="0 0 24 24"
            fill="none"
            className="animate-star-twinkle absolute"
            style={
              {
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                filter:
                  'drop-shadow(0 0 5px rgba(252,243,227,0.85)) drop-shadow(0 0 12px rgba(235,211,162,0.65))',
                '--star-dur': star.duration,
                '--star-delay': star.delay,
                '--star-min': star.minOpacity,
                '--star-max': star.maxOpacity,
              } as React.CSSProperties
            }
          >
            <path
              d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
              fill="#fcf3e3"
            />
          </svg>
        ) : (
          <span
            key={star.id}
            className="animate-star-twinkle absolute rounded-full bg-[#fcf3e3]"
            style={
              {
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                boxShadow:
                  '0 0 6px 1.5px rgba(252,243,227,0.85), 0 0 16px 4px rgba(235,211,162,0.45)',
                '--star-dur': star.duration,
                '--star-delay': star.delay,
                '--star-min': star.minOpacity,
                '--star-max': star.maxOpacity,
              } as React.CSSProperties
            }
          />
        )
      )}
    </div>
  );
};
