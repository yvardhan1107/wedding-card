import React from 'react';

export function PalaceArchTop() {
  return (
    <div className="palace-arch-top" aria-hidden="true">
      <svg viewBox="0 0 600 90" fill="none" preserveAspectRatio="none">
        <path
          d="M0 0H600V24C540 24 510 56 450 56C390 56 360 28 300 72C240 28 210 56 150 56C90 56 60 24 0 24V0Z"
          fill="#641C2C"
        />
        <path
          d="M0 24C60 24 90 56 150 56C210 56 240 28 300 72C360 28 390 56 450 56C510 56 540 24 600 24"
          stroke="#D4AF37"
          strokeWidth="3"
        />
        <path
          d="M0 32C60 32 90 64 150 64C210 64 240 36 300 80C360 36 390 64 450 64C510 64 540 32 600 32"
          stroke="#D4AF37"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

export function GaneshaIcon({ className = 'ganesha-svg' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ganeshGold" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6DF96" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#9B7218" />
        </linearGradient>
      </defs>
      {/* Ornate Crown (Mukut) */}
      <path
        d="M48 34L54 19L60 25L66 19L72 34H48Z"
        fill="url(#ganeshGold)"
      />
      <circle cx="60" cy="17" r="2.6" fill="#F6DF96" />
      {/* Left & Right Ears */}
      <path
        d="M44 38C33 36 27 45 30 56C32 63 39 65 44 61"
        stroke="url(#ganeshGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="rgba(212,175,55,0.16)"
      />
      <path
        d="M76 38C87 36 93 45 90 56C88 63 81 65 76 61"
        stroke="url(#ganeshGold)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="rgba(212,175,55,0.16)"
      />
      {/* Head & Curved Trunk */}
      <path
        d="M60 33C50 33 43 40 43 49C43 56 48 61 54 63C55 69 52 75 46 78C42 80 39 77 41 74C42 72 45 72 46 74C47 71 45 68 41 69C36 70 34 77 38 82C43 88 53 86 59 78C63 72 64 66 64 62C71 60 77 55 77 49C77 40 70 33 60 33Z"
        fill="url(#ganeshGold)"
      />
      {/* Sacred Tilak */}
      <path d="M58 41L60 36L62 41L60 45Z" fill="#641C2C" />
      {/* Eyes */}
      <circle cx="53" cy="46" r="1.6" fill="#641C2C" />
      <circle cx="67" cy="46" r="1.6" fill="#641C2C" />
      {/* Decorative Base / Lotus */}
      <path
        d="M36 94C44 89 52 91 60 95C68 91 76 89 84 94C76 99 68 100 60 98C52 100 44 99 36 94Z"
        fill="url(#ganeshGold)"
      />
    </svg>
  );
}

export function GaneshaMedallion() {
  return (
    <div className="medallion-wrap" aria-hidden="true">
      <div className="medallion-ribbon" />
      <div className="medallion-stage">
        <svg viewBox="0 0 160 160" className="mandala-spin" fill="none">
          <circle cx="80" cy="80" r="72" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.55" />
          <circle cx="80" cy="80" r="62" stroke="#254D3B" strokeWidth="1" strokeOpacity="0.35" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="80"
              cy="18"
              rx="6"
              ry="14"
              fill="#D4AF37"
              fillOpacity="0.22"
              transform={`rotate(${i * 30} 80 80)`}
            />
          ))}
        </svg>
        <div className="medallion-frame">
          <GaneshaIcon className="ganesha-svg" />
        </div>
      </div>
    </div>
  );
}

export function RoyalElephantPair() {
  return (
    <div className="royal-elephants-row" aria-hidden="true">
      {['left', 'right'].map((side) => (
        <svg
          key={side}
          viewBox="0 0 96 68"
          className={`elephant-svg elephant-${side}`}
          fill="none"
        >
          {/* Ceremonial Elephant Silhouette */}
          <path
            d="M24 44C20 44 16 40 16 33C16 25 22 18 32 18H56C65 18 72 24 72 33C72 38 76 41 80 39C83 37 85 33 84 29C87 30 89 34 88 39C87 45 81 48 75 46C71 45 69 42 67 39V58H58V46H46V58H37V46H29V58H21V44H24Z"
            fill="#641C2C"
          />
          {/* Gold Caparison (Jhoole) */}
          <path
            d="M32 20H55C59 20 62 24 62 30V37H30V26C30 22 31 20 32 20Z"
            fill="#254D3B"
            stroke="#D4AF37"
            strokeWidth="1.8"
          />
          {/* Gold Howdah / Crown */}
          <path d="M39 18L44 10L49 18H39Z" fill="#D4AF37" />
          {/* Tusk */}
          <path d="M71 35C75 37 78 36 80 34" stroke="#FFF5E4" strokeWidth="2" strokeLinecap="round" />
          {/* Eye */}
          <circle cx="66" cy="26" r="1.4" fill="#D4AF37" />
        </svg>
      ))}
    </div>
  );
}

export function RoyalPeacockPair() {
  return (
    <div className="royal-peacocks-row" aria-hidden="true">
      {['left', 'right'].map((side) => (
        <svg
          key={side}
          viewBox="0 0 80 56"
          className={`peacock-svg peacock-${side}`}
          fill="none"
        >
          {/* Tail Plume */}
          <path
            d="M10 42C6 30 14 16 28 16C34 16 38 22 36 30C34 38 22 44 10 42Z"
            fill="#254D3B"
            stroke="#D4AF37"
            strokeWidth="1.4"
          />
          <circle cx="20" cy="27" r="3" fill="#D4AF37" />
          <circle cx="27" cy="23" r="2.2" fill="#D4AF37" />
          {/* Body & Neck */}
          <path
            d="M32 42C36 34 44 26 48 16C50 12 54 11 57 13C59 15 58 18 55 19C52 20 50 25 49 32C48 39 42 44 34 44L32 42Z"
            fill="#641C2C"
          />
          {/* Crest */}
          <path d="M51 11L49 6M53 11L53 5M55 12L57 7" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
          {/* Beak */}
          <path d="M57 14L62 15L57 17Z" fill="#D4AF37" />
        </svg>
      ))}
    </div>
  );
}

export function FloralDivider() {
  return (
    <div className="floral-divider" aria-hidden="true">
      <span className="divider-line" />
      <svg width="40" height="24" viewBox="0 0 40 24" fill="none">
        <path
          d="M20 2C22.4 7 27 9.5 34 12C27 14.5 22.4 17 20 22C17.6 17 13 14.5 6 12C13 9.5 17.6 7 20 2Z"
          fill="#D4AF37"
        />
        <circle cx="20" cy="12" r="3" fill="#641C2C" />
        <circle cx="8" cy="12" r="1.6" fill="#254D3B" />
        <circle cx="32" cy="12" r="1.6" fill="#254D3B" />
      </svg>
      <span className="divider-line" />
    </div>
  );
}

export function RoyalCorners() {
  return (
    <div className="royal-corners" aria-hidden="true">
      {['tl', 'tr', 'bl', 'br'].map((pos) => (
        <svg
          key={pos}
          className={`royal-corner corner-${pos}`}
          viewBox="0 0 64 64"
          fill="none"
        >
          <path d="M4 60V16C4 9.373 9.373 4 16 4H60" stroke="#D4AF37" strokeWidth="2.2" />
          <path
            d="M12 52V20C12 15.582 15.582 12 20 12H52"
            stroke="#254D3B"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          <circle cx="12" cy="12" r="3.8" fill="#D4AF37" />
          <path d="M22 4C22 8.5 18.5 12 14 12" stroke="#D4AF37" strokeWidth="1.3" />
          <path d="M4 22C8.5 22 12 18.5 12 14" stroke="#D4AF37" strokeWidth="1.3" />
        </svg>
      ))}
    </div>
  );
}
