// Original city skyline silhouette with lit windows, drawn as SVG.
const buildings = [
  { x: 0, w: 70, h: 150 }, { x: 62, w: 52, h: 210 }, { x: 108, w: 84, h: 120 },
  { x: 186, w: 46, h: 250 }, { x: 226, w: 78, h: 165 }, { x: 298, w: 54, h: 285 },
  { x: 346, w: 90, h: 140 }, { x: 430, w: 48, h: 225 }, { x: 472, w: 72, h: 175 },
  { x: 538, w: 56, h: 300 }, { x: 588, w: 86, h: 130 }, { x: 668, w: 50, h: 240 },
  { x: 712, w: 80, h: 160 }, { x: 786, w: 54, h: 205 }, { x: 834, w: 92, h: 145 },
  { x: 920, w: 48, h: 265 }, { x: 962, w: 76, h: 180 }, { x: 1032, w: 58, h: 220 },
  { x: 1084, w: 84, h: 150 }, { x: 1162, w: 52, h: 255 }, { x: 1208, w: 80, h: 135 },
  { x: 1282, w: 56, h: 195 }, { x: 1332, w: 90, h: 160 }, { x: 1416, w: 48, h: 235 },
];

function windowsFor(b, seed) {
  const out = [];
  const cols = Math.max(2, Math.floor(b.w / 18));
  const rows = Math.max(3, Math.floor(b.h / 26));
  for (let c = 0; c < cols; c += 1) {
    for (let r = 0; r < rows; r += 1) {
      if ((c * 7 + r * 13 + seed * 5) % 4 === 0) {
        out.push(
          <rect
            key={`${c}-${r}`}
            x={b.x + 8 + c * 16}
            y={320 - b.h + 14 + r * 24}
            width="6"
            height="9"
            fill="#fbbf24"
            opacity="0.75"
          />,
        );
      }
    }
  }
  return out;
}

export default function Skyline({ className = '', fill = '#0a0e16' }) {
  return (
    <svg
      viewBox="0 0 1464 320"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={320 - b.h} width={b.w} height={b.h} fill={fill} />
          {windowsFor(b, i)}
        </g>
      ))}
    </svg>
  );
}
