import { useRef } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { projects } from '../data/content.js';

// Card with CSS 3D tilt that follows the pointer.
function TiltCard({ project, index }) {
  const ref = useRef(null);

  const onMove = (event) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div className="tilt-scene reveal">
      <article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="tilt-card relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-panel p-6"
      >
        <div className="halftone absolute inset-x-0 top-0 h-24" aria-hidden="true" />
        <div className="tilt-layer relative flex items-start justify-between gap-3">
          <span className="font-display text-4xl text-stroke-red">0{index + 1}</span>
          <span className="rounded-sm bg-hero px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-white">
            {project.status}
          </span>
        </div>
        <h3 className="tilt-layer relative mt-5 font-display text-2xl leading-snug">{project.title}</h3>
        <p className="relative mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>
        <ul className="relative mt-5 space-y-1.5 text-sm text-paper/85">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-hero" aria-hidden="true">▸</span>
              {item}
            </li>
          ))}
        </ul>
        <ul className="relative mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-sm border border-line px-2.5 py-1 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="tilt-layer relative mt-6 inline-flex w-fit items-center gap-2 font-semibold text-hero transition hover:text-white"
          >
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
      </article>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading kicker="Chapter 03" title="Missions / Projects" />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <TiltCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
