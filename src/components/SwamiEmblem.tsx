import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface SwamiEmblemProps {
  className?: string;
  variant?: 'header' | 'hero' | 'footer';
}

/**
 * Traditional spiritual lotus-and-diya emblem inspired by Shri Swami Samarth heritage.
 * Renders SITE_CONFIG.officialLogoUrl with a resilient inline SVG fallback.
 */
export function SwamiEmblem({
  className = 'w-11 h-11',
  variant = 'header',
}: SwamiEmblemProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (SITE_CONFIG.officialLogoUrl && !imgFailed) {
    return (
      <img
        src={SITE_CONFIG.officialLogoUrl}
        alt={`${SITE_CONFIG.nameEnglish} Logo`}
        className={`${className} rounded-full object-cover shrink-0 ring-1 ${
          variant === 'footer' ? 'ring-[#D9A73D]/70' : 'ring-[#B8860B]/55'
        }`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
      />
    );
  }

  const isLight = variant === 'footer';
  const strokeMain = isLight ? '#EBD191' : '#9C3D0A';
  const strokeAccent = isLight ? '#D9A73D' : '#B8860B';
  const fillInner = isLight ? '#4A0E17' : '#FFF7EA';
  const fillCore = isLight ? '#D9A73D' : '#C85A17';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      role="img"
      aria-label="Shree Swami Samarth Classes Emblem Placeholder"
    >
      {/* Outer sacred circle */}
      <circle
        cx="32"
        cy="32"
        r="30"
        fill={fillInner}
        stroke={strokeAccent}
        strokeWidth="1.5"
      />
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke={strokeMain}
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
        opacity="0.7"
      />

      {/* Stylized 8-petal lotus / aura motif */}
      <path
        d="M32 10C35.5 16 37 21 32 25C27 21 28.5 16 32 10Z"
        fill={fillCore}
        fillOpacity="0.18"
        stroke={strokeMain}
        strokeWidth="1.2"
      />
      <path
        d="M32 54C35.5 48 37 43 32 39C27 43 28.5 48 32 54Z"
        fill={fillCore}
        fillOpacity="0.18"
        stroke={strokeMain}
        strokeWidth="1.2"
      />
      <path
        d="M10 32C16 28.5 21 27 25 32C21 37 16 35.5 10 32Z"
        fill={fillCore}
        fillOpacity="0.18"
        stroke={strokeMain}
        strokeWidth="1.2"
      />
      <path
        d="M54 32C48 28.5 43 27 39 32C43 37 48 35.5 54 32Z"
        fill={fillCore}
        fillOpacity="0.18"
        stroke={strokeMain}
        strokeWidth="1.2"
      />

      {/* Diagonal sacred rays */}
      <path
        d="M16.5 16.5C21.5 18 25 20.5 26 26C20.5 25 18 21.5 16.5 16.5Z"
        stroke={strokeAccent}
        strokeWidth="1.1"
        opacity="0.85"
      />
      <path
        d="M47.5 16.5C46 21.5 43.5 25 38 26C39 20.5 42.5 18 47.5 16.5Z"
        stroke={strokeAccent}
        strokeWidth="1.1"
        opacity="0.85"
      />
      <path
        d="M16.5 47.5C18 42.5 20.5 39 26 38C25 43.5 21.5 46 16.5 47.5Z"
        stroke={strokeAccent}
        strokeWidth="1.1"
        opacity="0.85"
      />
      <path
        d="M47.5 47.5C42.5 46 39 43.5 38 38C43.5 39 46 42.5 47.5 47.5Z"
        stroke={strokeAccent}
        strokeWidth="1.1"
        opacity="0.85"
      />

      {/* Inner sanctuary ring and stylized Marathi 'श्री' inspired crest */}
      <circle
        cx="32"
        cy="32"
        r="11.5"
        fill={isLight ? '#2C070D' : '#FBF2E2'}
        stroke={strokeAccent}
        strokeWidth="1.2"
      />
      <text
        x="32"
        y="36.5"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill={isLight ? '#EBD191' : '#4A0E17'}
        style={{ fontFamily: "'Noto Serif Devanagari', Georgia, serif" }}
      >
        श्री
      </text>
    </svg>
  );
}
