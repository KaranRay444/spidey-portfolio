import { marqueeItems } from '../data/content.js';

function Row({ reverse = false, dark = false }) {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className={`marquee-wrap overflow-hidden py-3 ${dark ? 'bg-ink text-paper' : 'bg-hero text-white'}`}
      aria-hidden="true"
    >
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 font-display text-lg uppercase tracking-wide">
            {item}
            <span className={dark ? 'text-hero' : 'text-white/70'}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Crossed, angled marquee strips.
export default function Marquee() {
  return (
    <div className="relative z-40 -my-6 select-none">
      <div className="-rotate-2 scale-[1.03] shadow-2xl">
        <Row />
      </div>
      <div className="-mt-9 rotate-[1.4deg] scale-[1.03] border-y border-line shadow-2xl">
        <Row reverse dark />
      </div>
    </div>
  );
}
