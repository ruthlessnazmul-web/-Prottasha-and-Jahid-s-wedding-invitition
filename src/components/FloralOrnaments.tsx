import React from 'react';

/**
 * Multi-layered botanical peony blossom for luxury floral borders.
 */
const PeonyBlossom: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  gradOuter: string;
  gradInner: string;
}> = ({ cx, cy, scale = 1, gradOuter, gradInner }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`} filter="url(#softFloralShadow)">
    {/* Outer ruffled petals */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <ellipse
        key={angle}
        cx={Math.cos((angle * Math.PI) / 180) * 18}
        cy={Math.sin((angle * Math.PI) / 180) * 18}
        rx="20"
        ry="15"
        transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 18}, ${Math.sin((angle * Math.PI) / 180) * 18})`}
        fill={`url(#${gradOuter})`}
        opacity="0.92"
      />
    ))}
    {/* Mid cupped petals */}
    {[22, 82, 142, 202, 262, 322].map((angle) => (
      <ellipse
        key={angle}
        cx={Math.cos((angle * Math.PI) / 180) * 10}
        cy={Math.sin((angle * Math.PI) / 180) * 10}
        rx="14"
        ry="11"
        transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 10}, ${Math.sin((angle * Math.PI) / 180) * 10})`}
        fill={`url(#${gradInner})`}
      />
    ))}
    {/* Inner rosebud swirl */}
    <circle cx="0" cy="0" r="10" fill="#e69ab0" />
    <path
      d="M-5 -2 C-2 -7, 6 -6, 6 0 C6 5, -2 7, -6 2"
      stroke="#fff2f6"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
      opacity="0.7"
    />
    {/* Golden stamen center */}
    <circle cx="0" cy="0" r="4.5" fill="#f3cf8a" />
    <circle cx="-2" cy="-1.5" r="1.3" fill="#fff7e2" />
    <circle cx="2" cy="1.5" r="1.1" fill="#fff7e2" />
    <circle cx="1.5" cy="-2" r="1" fill="#fff7e2" />
  </g>
);

export const FloralBorderTop: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 460 155"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    style={{ width: '100%', height: 'auto', display: 'block', pointerEvents: 'none' }}
  >
    <defs>
      <radialGradient id="peonyPink1" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#fff6f8" />
        <stop offset="52%" stopColor="#f3c5d2" />
        <stop offset="100%" stopColor="#c97a93" />
      </radialGradient>
      <radialGradient id="peonyPink2" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#fdebf0" />
        <stop offset="55%" stopColor="#e2a3b6" />
        <stop offset="100%" stopColor="#ab5f79" />
      </radialGradient>
      <linearGradient id="goldLeaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f5e2ba" />
        <stop offset="50%" stopColor="#c9a467" />
        <stop offset="100%" stopColor="#8d6731" />
      </linearGradient>
      <radialGradient id="pearlGrad" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="60%" stopColor="#f6ebe6" />
        <stop offset="100%" stopColor="#cfb0a7" />
      </radialGradient>
      <filter id="softFloralShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#5d2c44" floodOpacity="0.18" />
      </filter>
    </defs>

    {/* Botanical gold & dusty-rose foliage */}
    <g opacity="0.78">
      <path d="M10 0 C28 45, 76 62, 108 38 C82 14, 42 4, 10 0Z" fill="url(#goldLeaf)" />
      <path d="M450 0 C432 45, 384 62, 352 38 C378 14, 418 4, 450 0Z" fill="url(#goldLeaf)" />
      <path d="M96 0 C106 46, 144 68, 172 48 C152 22, 122 8, 96 0Z" fill="#d9b4c0" opacity="0.7" />
      <path d="M364 0 C354 46, 316 68, 288 48 C308 22, 338 8, 364 0Z" fill="#d9b4c0" opacity="0.7" />
      <path d="M175 0 C192 28, 212 36, 230 26 C214 12, 194 4, 175 0Z" fill="url(#goldLeaf)" opacity="0.6" />
      <path d="M285 0 C268 28, 248 36, 230 26 C246 12, 266 4, 285 0Z" fill="url(#goldLeaf)" opacity="0.6" />
    </g>

    {/* Draped pearl garlands */}
    <path
      d="M0 36 Q115 92 230 48 Q345 92 460 36"
      stroke="url(#goldLeaf)"
      strokeWidth="1.2"
      strokeDasharray="2 5"
      fill="none"
      opacity="0.72"
    />
    {[44, 78, 114, 152, 308, 346, 382, 416].map((cx, i) => (
      <circle
        key={cx}
        cx={cx}
        cy={i % 2 === 0 ? 58 : 68}
        r={i % 2 === 0 ? 3.6 : 2.7}
        fill="url(#pearlGrad)"
      />
    ))}

    {/* Layered Peonies */}
    <PeonyBlossom cx={48} cy={26} scale={1.1} gradOuter="peonyPink2" gradInner="peonyPink1" />
    <PeonyBlossom cx={412} cy={26} scale={1.1} gradOuter="peonyPink2" gradInner="peonyPink1" />
    <PeonyBlossom cx={124} cy={18} scale={0.76} gradOuter="peonyPink1" gradInner="peonyPink2" />
    <PeonyBlossom cx={336} cy={18} scale={0.76} gradOuter="peonyPink1" gradInner="peonyPink2" />
    <PeonyBlossom cx={230} cy={6} scale={0.58} gradOuter="peonyPink1" gradInner="peonyPink2" />

    {/* Hanging pearl drops */}
    {[
      { x: 36, y: 108, r: 4 },
      { x: 74, y: 94, r: 3.2 },
      { x: 386, y: 94, r: 3.2 },
      { x: 424, y: 108, r: 4 },
    ].map((p) => (
      <g key={`${p.x}-${p.y}`}>
        <line x1={p.x} y1={p.y - 28} x2={p.x} y2={p.y} stroke="#c9a467" strokeWidth="0.9" opacity="0.72" />
        <circle cx={p.x} cy={p.y} r={p.r} fill="url(#pearlGrad)" />
      </g>
    ))}
  </svg>
);

export const FloralBorderBottom: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 460 165"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    style={{ width: '100%', height: 'auto', display: 'block', pointerEvents: 'none' }}
  >
    <defs>
      <radialGradient id="bPeony1" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#fff6f8" />
        <stop offset="52%" stopColor="#f2c0cf" />
        <stop offset="100%" stopColor="#c77690" />
      </radialGradient>
      <radialGradient id="bPeony2" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#fdebf0" />
        <stop offset="55%" stopColor="#dfa0b4" />
        <stop offset="100%" stopColor="#aa5c76" />
      </radialGradient>
      <linearGradient id="bGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f5e2ba" />
        <stop offset="55%" stopColor="#c9a467" />
        <stop offset="100%" stopColor="#8d6731" />
      </linearGradient>
      <radialGradient id="bPearl" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="65%" stopColor="#f4e6e0" />
        <stop offset="100%" stopColor="#cfaea5" />
      </radialGradient>
      <filter id="softFloralShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="-2" stdDeviation="4" floodColor="#5d2c44" floodOpacity="0.18" />
      </filter>
    </defs>

    {/* Botanical leaves */}
    <g opacity="0.8">
      <path d="M8 165 C28 112, 82 98, 118 128 C84 148, 46 160, 8 165Z" fill="url(#bGold)" />
      <path d="M452 165 C432 112, 378 98, 342 128 C376 148, 414 160, 452 165Z" fill="url(#bGold)" />
      <path d="M152 165 C172 118, 204 110, 230 134 C206 150, 180 160, 152 165Z" fill="#d9b2bf" opacity="0.72" />
      <path d="M308 165 C288 118, 256 110, 230 134 C254 150, 280 160, 308 165Z" fill="#d9b2bf" opacity="0.72" />
    </g>

    {/* Twin ornamental facing peacocks */}
    <g transform="translate(116, 98)" opacity="0.92">
      <path
        d="M0 32 C-6 18, 4 4, 15 6 C20 7, 21 12, 18 16 C26 20, 34 30, 26 42 C18 48, 4 42, 0 32Z"
        fill="url(#bGold)"
      />
      <circle cx="15" cy="10" r="1.5" fill="#472438" />
      <path d="M18 8 L23 7 L19 11Z" fill="#b47f3d" />
      <path d="M9 4 C10 -2, 13 -3, 14 2" stroke="#c9a467" strokeWidth="1.2" fill="none" />
    </g>
    <g transform="translate(344, 98) scale(-1, 1)" opacity="0.92">
      <path
        d="M0 32 C-6 18, 4 4, 15 6 C20 7, 21 12, 18 16 C26 20, 34 30, 26 42 C18 48, 4 42, 0 32Z"
        fill="url(#bGold)"
      />
      <circle cx="15" cy="10" r="1.5" fill="#472438" />
      <path d="M18 8 L23 7 L19 11Z" fill="#b47f3d" />
      <path d="M9 4 C10 -2, 13 -3, 14 2" stroke="#c9a467" strokeWidth="1.2" fill="none" />
    </g>

    {/* Layered Bottom Peonies */}
    <PeonyBlossom cx={230} cy={136} scale={1.18} gradOuter="bPeony2" gradInner="bPeony1" />
    <PeonyBlossom cx={60} cy={140} scale={0.96} gradOuter="bPeony1" gradInner="bPeony2" />
    <PeonyBlossom cx={400} cy={140} scale={0.96} gradOuter="bPeony1" gradInner="bPeony2" />
    <PeonyBlossom cx={148} cy={150} scale={0.68} gradOuter="bPeony1" gradInner="bPeony2" />
    <PeonyBlossom cx={312} cy={150} scale={0.68} gradOuter="bPeony1" gradInner="bPeony2" />

    {/* Pearl accents */}
    {[30, 96, 158, 192, 268, 302, 364, 430].map((cx, i) => (
      <circle key={cx} cx={cx} cy={106 + (i % 2) * 14} r={3.2} fill="url(#bPearl)" />
    ))}
  </svg>
);

export const CrestEmblem: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M32 8 C26 16, 26 24, 32 30 C38 24, 38 16, 32 8Z"
      stroke="#9a6e42"
      strokeWidth="1.6"
      fill="rgba(201,164,103,0.18)"
    />
    <path
      d="M32 30 C22 22, 12 24, 10 34 C18 36, 26 35, 32 30Z"
      stroke="#9a6e42"
      strokeWidth="1.5"
      fill="rgba(201,164,103,0.12)"
    />
    <path
      d="M32 30 C42 22, 52 24, 54 34 C46 36, 38 35, 32 30Z"
      stroke="#9a6e42"
      strokeWidth="1.5"
      fill="rgba(201,164,103,0.12)"
    />
    <path d="M18 42 Q32 50 46 42" stroke="#9a6e42" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    <circle cx="32" cy="48" r="2.2" fill="#c9a467" />
  </svg>
);
