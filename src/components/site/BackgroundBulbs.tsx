import type { CSSProperties } from "react";

type BulbPlacement = {
  x: string;
  y: string;
  size: number;
  rotate: number;
  opacity: number;
};

// Irregularly distributed positions, with varied scale and rotation.
const bulbPlacements: BulbPlacement[] = [
  { x: "3%", y: "2%", size: 15, rotate: -12, opacity: 0.72 },
  { x: "22%", y: "4%", size: 12, rotate: 10, opacity: 0.56 },
  { x: "55%", y: "2.5%", size: 17, rotate: -7, opacity: 0.68 },
  { x: "82%", y: "5%", size: 13, rotate: 16, opacity: 0.6 },
  { x: "96%", y: "3%", size: 16, rotate: -14, opacity: 0.72 },
  { x: "12%", y: "9%", size: 11, rotate: 7, opacity: 0.52 },
  { x: "37%", y: "11%", size: 14, rotate: -17, opacity: 0.62 },
  { x: "70%", y: "9%", size: 12, rotate: 13, opacity: 0.56 },
  { x: "91%", y: "14%", size: 17, rotate: -5, opacity: 0.72 },
  { x: "5%", y: "20%", size: 16, rotate: 11, opacity: 0.68 },
  { x: "28%", y: "18%", size: 12, rotate: -15, opacity: 0.56 },
  { x: "50%", y: "22%", size: 14, rotate: 8, opacity: 0.64 },
  { x: "75%", y: "19%", size: 12, rotate: -9, opacity: 0.55 },
  { x: "97%", y: "25%", size: 15, rotate: 15, opacity: 0.68 },
  { x: "16%", y: "29%", size: 13, rotate: -11, opacity: 0.6 },
  { x: "43%", y: "32%", size: 17, rotate: 8, opacity: 0.7 },
  { x: "64%", y: "29%", size: 11, rotate: 17, opacity: 0.5 },
  { x: "87%", y: "35%", size: 14, rotate: -8, opacity: 0.62 },
  { x: "7%", y: "41%", size: 12, rotate: 13, opacity: 0.57 },
  { x: "31%", y: "44%", size: 15, rotate: -10, opacity: 0.66 },
  { x: "54%", y: "42%", size: 12, rotate: 9, opacity: 0.54 },
  { x: "79%", y: "47%", size: 17, rotate: -14, opacity: 0.7 },
  { x: "95%", y: "45%", size: 11, rotate: 6, opacity: 0.5 },
  { x: "19%", y: "53%", size: 14, rotate: 16, opacity: 0.62 },
  { x: "46%", y: "57%", size: 13, rotate: -7, opacity: 0.58 },
  { x: "68%", y: "54%", size: 16, rotate: 11, opacity: 0.68 },
  { x: "89%", y: "60%", size: 12, rotate: -13, opacity: 0.55 },
  { x: "4%", y: "66%", size: 15, rotate: -4, opacity: 0.66 },
  { x: "27%", y: "69%", size: 11, rotate: 14, opacity: 0.52 },
  { x: "57%", y: "72%", size: 16, rotate: -12, opacity: 0.68 },
  { x: "82%", y: "68%", size: 13, rotate: 9, opacity: 0.58 },
  { x: "97%", y: "76%", size: 15, rotate: -17, opacity: 0.65 },
  { x: "13%", y: "81%", size: 11, rotate: 8, opacity: 0.52 },
  { x: "39%", y: "84%", size: 14, rotate: -9, opacity: 0.61 },
  { x: "63%", y: "88%", size: 12, rotate: 16, opacity: 0.56 },
  { x: "88%", y: "85%", size: 17, rotate: -6, opacity: 0.7 },
  { x: "22%", y: "93%", size: 13, rotate: 12, opacity: 0.58 },
  { x: "75%", y: "96%", size: 14, rotate: -12, opacity: 0.62 },
];

function GlowingBulb({ index, style }: { index: number; style: CSSProperties }) {
  const id = "warm-bulb-" + index;

  return (
    <svg viewBox="0 0 48 56" className="page-bulb absolute overflow-visible" style={style} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id + "-halo"}>
          <stop offset="0%" stopColor="#fff0b1" stopOpacity="1" />
          <stop offset="38%" stopColor="#ffc84d" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffad03" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-glass"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff5c9" />
          <stop offset="48%" stopColor="#ffd76d" />
          <stop offset="100%" stopColor="#bf8129" />
        </linearGradient>
        <filter id={id + "-blur"} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <circle cx="24" cy="21" r="18" fill={"url(#" + id + "-halo)"} filter={"url(#" + id + "-blur)"} />
      <circle cx="24" cy="21" r="11.5" fill="#ffcf58" opacity="0.15" />

      <g stroke="#ffe19a" strokeWidth="1.5" strokeLinecap="round" opacity="0.95">
        <path d="M24 1.8V5" />
        <path d="M11.7 7.2 14 9.5" />
        <path d="M36.3 7.2 34 9.5" />
        <path d="M5.5 20h3.4" />
        <path d="M39.1 20h3.4" />
        <path d="m9.4 31 2.6-1.4" />
        <path d="m38.6 31-2.6-1.4" />
      </g>

      <path
        d="M24 6.2c-7.2 0-12.2 5.2-12.2 12.1 0 4.4 2.1 7.4 5 10.6 1.8 2 2.5 3.6 2.6 6h9.2c.1-2.4.8-4 2.6-6 2.9-3.2 5-6.2 5-10.6C36.2 11.4 31.2 6.2 24 6.2Z"
        fill={"url(#" + id + "-glass)"}
        fillOpacity="0.92"
        stroke="#e3b34f"
        strokeWidth="1.45"
      />
      <path d="M17.2 14.4c1.3-3.2 4-4.8 7-4.8" fill="none" stroke="#fff9e5" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
      <path d="M19.5 24.5 22 20l2 4.1 2.5-4.1 2 4.5" fill="none" stroke="#fffbe7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 27.2h10" stroke="#fff5cd" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M19.4 35h9.2v3.2h-9.2z" fill="#d5aa57" stroke="#f4d17e" strokeWidth="0.9" />
      <path d="M20.2 39h7.6v2.6c0 1-.8 1.8-1.8 1.8H22c-1 0-1.8-.8-1.8-1.8V39Z" fill="#a47a3e" stroke="#e5bd6b" strokeWidth="0.9" />
      <path d="M20 37.2h8M20.3 40.1h7.4" stroke="#fff0b8" strokeWidth="0.8" strokeLinecap="round" opacity="0.95" />
      <path d="M22.2 43.5h3.6" stroke="#e5bd6b" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function BackgroundBulbs() {
  return (
    <div className="page-bulbs-layer pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {bulbPlacements.map((placement, index) => (
        <GlowingBulb
          key={index}
          index={index}
          style={{
            left: placement.x,
            top: placement.y,
            width: placement.size,
            height: placement.size * 1.17,
            transform: "rotate(" + placement.rotate + "deg)",
            opacity: placement.opacity,
          }}
        />
      ))}
    </div>
  );
}
