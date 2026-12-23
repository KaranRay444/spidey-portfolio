import SectionHeading from './SectionHeading.jsx';
import { education, experience } from '../data/content.js';

export default function Experience() {
  return (
    <section id="experience" className="clip-slant bg-panel py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Chapter 04" title="Experience" />
        <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
          <article className="reveal rounded-md border border-line bg-ink p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl uppercase">{experience.role}</h3>
              <p className="font-mono text-sm text-hero">{experience.period}</p>
            </div>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted">
              {experience.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-1 text-hero" aria-hidden="true">▸</span>
                  {point}
                </li>
              ))}
            </ul>
          </article>
          <article className="reveal rounded-md border border-line bg-ink p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Education</p>
            <h3 className="mt-3 font-display text-xl leading-snug">{education.degree}</h3>
            <p className="mt-3 text-muted">{education.school}</p>
            <p className="mt-2 font-mono text-sm text-hero">{education.year}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
