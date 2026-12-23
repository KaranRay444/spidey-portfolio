import SectionHeading from './SectionHeading.jsx';
import SpiderEmblem from './SpiderEmblem.jsx';
import { profile } from '../data/content.js';

const facts = [
  ['Based in', profile.location],
  ['Focus', 'Data analysis + backend development'],
  ['Availability', profile.availability],
  ['Open to', 'Data Analyst and Backend / Node.js roles'],
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-28">
      <SectionHeading kicker="Chapter 01" title="About" />
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I am <span className="font-semibold text-paper">{profile.name}</span> (also known as{' '}
            {profile.alsoKnownAs}), a data analyst and backend developer based in Surat, Gujarat.
          </p>
          <p>
            On the data side, I write SQL, work in BigQuery, and clean and validate data so reporting
            can be trusted. On the engineering side, I build REST APIs and full-stack web applications
            with Node.js, Express and MongoDB, including authentication with Passport.js.
          </p>
          <p>
            I like work that is measurable: a query that answers a real question, an API that is tested,
            a dashboard that loads fast and tells the truth.
          </p>
        </div>
        <div className="reveal relative overflow-hidden rounded-md border border-line bg-panel p-6">
          <div className="halftone-red absolute inset-0" aria-hidden="true" />
          <SpiderEmblem className="relative h-12 w-12 text-hero" />
          <dl className="relative mt-6 space-y-4">
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-line pb-3 last:border-0 last:pb-0">
                <dt className="font-mono text-xs uppercase tracking-widest text-muted">{label}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
