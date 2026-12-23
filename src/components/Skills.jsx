import SectionHeading from './SectionHeading.jsx';
import { skillGroups } from '../data/content.js';

export default function Skills() {
  return (
    <section id="skills" className="clip-slant bg-panel py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Chapter 02" title="Powers & Skills" />
        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="reveal rounded-md border border-line bg-ink p-6 transition hover:border-hero/60"
            >
              <h3 className="font-display text-xl uppercase">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-sm border border-line bg-panel px-3 py-1.5 font-mono text-sm text-paper/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
