import React from 'react';

// Drapeaux SVG intégrés (format 3:2), affichés de façon identique sur tous les systèmes.
type FlagProps = { className?: string; round?: boolean };

const wrap = (children: React.ReactNode, viewBox = '0 0 30 20') =>
  ({ className = 'w-5 h-auto', round = false }: FlagProps) => (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={round ? 'xMidYMid slice' : undefined}
      className={`${className} ${round ? 'rounded-full' : 'rounded-[2px]'} shadow-[0_0_0_1px_rgba(0,0,0,0.12)] shrink-0`}
      aria-hidden="true"
    >
      {children}
    </svg>
  );

const FR = wrap(<>
  <rect width="10" height="20" fill="#002654" />
  <rect x="10" width="10" height="20" fill="#FFFFFF" />
  <rect x="20" width="10" height="20" fill="#CE1126" />
</>);

const GB = wrap(<>
  <clipPath id="gb-clip"><rect width="60" height="30" /></clipPath>
  <g clipPath="url(#gb-clip)">
    <rect width="60" height="30" fill="#012169" />
    <path d="M0,0 60,30 M60,0 0,30" stroke="#FFFFFF" strokeWidth="6" />
    <path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" strokeWidth="2" />
    <path d="M30,0 V30 M0,15 H60" stroke="#FFFFFF" strokeWidth="10" />
    <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
  </g>
</>, '0 0 60 30');

const star = (cx: number, cy: number, r: number, rot = 0) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? r : r * 0.382;
    const a = (Math.PI / 5) * i - Math.PI / 2 + rot;
    return `${(cx + radius * Math.cos(a)).toFixed(2)},${(cy + radius * Math.sin(a)).toFixed(2)}`;
  });
  return <polygon points={pts.join(' ')} fill="#FFDE00" />;
};

const CN = wrap(<>
  <rect width="30" height="20" fill="#DE2910" />
  {star(5, 5, 3)}
  {star(10, 2, 1, 0.9)}
  {star(12, 4, 1, 0.5)}
  {star(12, 7, 1, 0)}
  {star(10, 9, 1, -0.5)}
</>);

const DE = wrap(<>
  <rect width="30" height="6.67" fill="#000000" />
  <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
  <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
</>);

const IT = wrap(<>
  <rect width="10" height="20" fill="#009246" />
  <rect x="10" width="10" height="20" fill="#FFFFFF" />
  <rect x="20" width="10" height="20" fill="#CE2B37" />
</>);

const ES = wrap(<>
  <rect width="30" height="20" fill="#AA151B" />
  <rect y="5" width="30" height="10" fill="#F1BF00" />
</>);

export const FLAGS: Record<string, React.FC<FlagProps>> = {
  fr: FR,
  en: GB,
  'zh-CN': CN,
  de: DE,
  it: IT,
  es: ES
};
