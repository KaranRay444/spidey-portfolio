import { useRef } from 'react';
import CanvasBackground from './CanvasBackground.jsx';
import Skyline from './Skyline.jsx';
import SpiderEmblem from './SpiderEmblem.jsx';
import SpiderWeb from './SpiderWeb.jsx';
import SpideyFigure from './SpideyFigure.jsx';
import { profile } from '../data/content.js';

// Spotlight hero: moving the cursor (or finger) reveals the "masked"
// identity layer underneath the everyday one.
export default function Hero() {
  const ref = useRef(null);

  const onMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x}%`);
    el.style.setProperty('--my', `${y}%`);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-screen flex-col overflow-hidden pt-24"
    >
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(29,78,216,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(225,29,46,0.22),transparent_55%)]"
        aria-hidden="true"
      />
      <CanvasBackground />
      {/* Giant spider web + hanging web-slinger */}
      <SpiderWeb className="pointer-events-none absolute -right-40 -top-40 z-[6] h-[720px] w-[720px] animate-[spin_90s_linear_infinite]" opacity={0.5} />
      <SpiderWeb className="pointer-events-none absolute -left-56 bottom-24 z-[6] h-[520px] w-[520px]" opacity={0.28} />
      <SpideyFigure className="pointer-events-none absolute right-2 top-0 z-[25] h-[430px] w-auto drop-shadow-[0_18px_30px_rgba(225,29,46,0.35)] sm:right-10 sm:h-[540px] lg:right-24" />

      {/* Base layer: the everyday identity */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-56 pt-10">
        <p className="reveal font-mono text-sm text-hero">// {profile.location} — {profile.availability}</p>
        <h1 className="reveal mt-4 font-display text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
          KARAN
          <br />
          <span className="text-stroke">RAJBHAR</span>
        </h1>
        <p className="reveal mt-6 max-w-xl text-lg text-muted">{profile.summary}</p>
        <div className="reveal mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-sm bg-hero px-6 py-3 font-semibold text-white transition hover:bg-heroDark">
            View projects
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-sm border border-line px-6 py-3 font-semibold transition hover:border-paper">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-sm border border-line px-6 py-3 font-semibold transition hover:border-paper">
            LinkedIn
          </a>
        </div>
        <p className="mt-10 hidden font-mono text-xs uppercase tracking-widest text-muted md:block">
          Move your cursor — something is hiding in the dark
        </p>
      </div>

      {/* Reveal layer: the masked identity, shown inside the spotlight */}
      <div className="spotlight-reveal pointer-events-none absolute inset-0 z-20 bg-[#12060a]" aria-hidden="true">
        <div className="halftone-red absolute inset-0" />
        <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-5 pb-56 pt-10">
          <p className="font-mono text-sm text-hero">// by night: backend builder</p>
          <p className="mt-4 font-display text-6xl leading-[0.95] text-hero sm:text-7xl lg:text-8xl">
            THE WEB
            <br />
            <span className="text-stroke-red">SLINGER</span>
          </p>
          <p className="mt-6 flex max-w-xl items-center gap-3 text-lg text-paper/90">
            <SpiderEmblem className="h-9 w-9 shrink-0 text-hero" />
            Node.js APIs, clean data pipelines, and interfaces with a pulse.
          </p>
        </div>
      </div>

      {/* Parallax skyline layers */}
      <Skyline className="pointer-events-none absolute bottom-10 left-0 z-[5] h-56 w-full opacity-60" fill="#10182a" />
      <Skyline className="pointer-events-none absolute bottom-0 left-0 z-30 h-44 w-full" fill="#05070c" />
    </section>
  );
}
