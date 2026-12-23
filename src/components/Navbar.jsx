import SpiderEmblem from './SpiderEmblem.jsx';
import { profile } from '../data/content.js';

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5 text-hero">
          <SpiderEmblem className="h-8 w-8" />
          <span className="font-display text-sm tracking-wide text-paper">
            KARAN<span className="text-hero">.</span>RAJBHAR
          </span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-paper">
              {label}
            </a>
          ))}
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-sm bg-hero px-4 py-2 text-sm font-semibold text-white transition hover:bg-heroDark"
        >
          Hire me
        </a>
      </nav>
    </header>
  );
}
