import Skyline from './Skyline.jsx';
import SpiderEmblem from './SpiderEmblem.jsx';
import { profile } from '../data/content.js';

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden pt-28">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-64 text-center">
        <SpiderEmblem className="reveal mx-auto h-14 w-14 text-hero" />
        <h2 className="reveal mt-6 font-display text-5xl uppercase leading-tight sm:text-6xl">
          Need a hand
          <br />
          <span className="text-stroke">in your city?</span>
        </h2>
        <p className="reveal mx-auto mt-5 max-w-xl text-lg text-muted">
          I am open to Data Analyst and Backend / Node.js roles in Surat, Gujarat and remote.
          The fastest way to reach me is email.
        </p>
        <div className="reveal mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-sm bg-hero px-7 py-3.5 font-semibold text-white transition hover:bg-heroDark"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm border border-line px-7 py-3.5 font-semibold transition hover:border-paper"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm border border-line px-7 py-3.5 font-semibold transition hover:border-paper"
          >
            LinkedIn
          </a>
        </div>
        <p className="mt-16 font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · Built with React, Vite, Tailwind CSS and GSAP.
          Original design inspired by superhero comic aesthetics; not affiliated with Marvel or Sony.
        </p>
      </div>
      <Skyline className="pointer-events-none absolute bottom-0 left-0 h-52 w-full" fill="#05070c" />
    </footer>
  );
}
