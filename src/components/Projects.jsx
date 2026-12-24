import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { web1, spydyStand } from '../assets.js';

gsap.registerPlugin(ScrollTrigger);


export const Projects = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const webRef = useRef(null);
  const spiderRef = useRef(null);

  const projectsList = [
    {
      title: 'Sales Analytics API + Dashboard',
      description:
        'Sales analytics system with CSV import, row-level validation with an import_errors table, analytics REST APIs and a chart dashboard, backed by PostgreSQL with automated tests and CI.',
      tags: ['Node.js', 'Express', 'PostgreSQL', 'CSV Import', 'REST APIs'],
      link: 'https://sales.karanrajbhar.in',
      caseStudy: '/projects/sales-analytics-api.html',
    },
    {
      title: 'TableTurn',
      description:
        'Restaurant QR ordering system with a live kitchen display (KOT), role-based staff views and real-time order tracking from table to bill.',
      tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Socket.io'],
      link: 'https://tableturn-9ytc.onrender.com',
      github: 'https://github.com/KaranRay444/tableturn',
    },
    {
      title: 'DocuAsk',
      description:
        'AI document assistant that answers questions from uploaded PDFs with source citations, using vector search for grounded, verifiable responses.',
      tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'Gemini AI'],
      link: 'https://docuask.karanrajbhar.in',
      github: 'https://github.com/KaranRay444/docuask',
    },
    {
      title: 'Cozio',
      description:
        'Full-stack listings web application with authentication, listings management and a MongoDB-backed data layer, deployed and running in production on Render.',
      tags: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Auth'],
      link: 'https://cozio.onrender.com/',
      caseStudy: '/projects/cozio.html',
    },
    {
      title: 'LanCall',
      description:
        'Local-network IP calling app connecting phones, Windows and the web on the same network, with inline photos and honest delivery status. Built and tested locally.',
      tags: ['JavaScript', 'WebSockets', 'Networking'],
      link: 'https://github.com/KaranRay444',
      caseStudy: '/projects/lancall.html',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(
          headerRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo(
          '.project-item',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.4)' },
          '-=0.3'
        )
        .fromTo(
          spiderRef.current,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
          '-=0.4'
        );

      gsap.set(webRef.current, { transformOrigin: 'top right' });
      gsap.to(webRef.current, {
        rotation: 8,
        repeat: -1,
        yoyo: true,
        duration: 6,
        ease: 'sine.inOut',
      });

      gsap.to(webRef.current, {
        scale: 1.1,
        opacity: 0.07,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: 'sine.inOut',
      });

      gsap.to(spiderRef.current, {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-white text-gray-900 pt-14 pb-28 px-4 sm:px-6 md:py-16 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100"
    >
      {/* Background Web Motif on Top Right */}
      <div className="absolute top-0 right-0 pointer-events-none overflow-hidden z-0">
        <img
          ref={webRef}
          src={web1}
          alt="Background Web"
          className="w-[340px] h-[340px] md:w-[700px] md:h-[700px] object-contain opacity-[0.04] mix-blend-multiply translate-x-1/4 -translate-y-1/4"
        />
      </div>

      {/* Standing Spider-Man Character in Bottom Left */}
      <div ref={spiderRef} className="absolute bottom-0 left-2 md:left-12 z-30 pointer-events-none">
        <img
          src={spydyStand}
          alt="Standing Spider-Man"
          className="w-20 sm:w-24 md:w-48 h-auto object-contain drop-shadow-2xl"
        />
      </div>

      {/* Section Header */}
      <div ref={headerRef} className="flex flex-col items-center text-center mb-10 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2">
          Featured Works
        </span>
        <h2
          className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic text-gray-900"
          style={{ textShadow: '2px 2px 0px #fca5a5' }}
        >
          PROJECTS.
        </h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      {/* Projects 2-Column Grid */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 z-10">
        {projectsList.map((project, idx) => {
          const Card = project.link ? 'a' : 'div';
          const cardProps = project.link
            ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
            : {};
          return (
          <Card
            key={idx}
            {...cardProps}
            className={`project-item group relative bg-gray-50/90 backdrop-blur-sm border border-gray-200 hover:border-[#a31515] p-5 md:p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_10px_25px_rgba(163,21,21,0.15)] transform hover:-translate-y-1${project.link ? ' cursor-pointer' : ''}`}
          >
            {/* Top red sliding bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-[#a31515] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-black uppercase tracking-tight text-gray-900 group-hover:text-[#a31515] transition-colors duration-300">
                  {project.title}
                </h3>
                {project.link ? (
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-[#a31515] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-[#a31515]/30 text-[#a31515] rounded-md whitespace-nowrap">
                    {project.status}
                  </span>
                )}
              </div>

              <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium mb-6">
                {project.description}
              </p>
            </div>

            {/* Tag Pills */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200/60">
              {project.tags.map((tag, tagIdx) => (
                <span
                  key={tagIdx}
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-gray-200 text-gray-600 group-hover:border-[#a31515]/30 group-hover:text-[#a31515] rounded-md transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Case study link (only for finished projects) */}
            {project.caseStudy ? (
            <span
              role="link"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.location.href = project.caseStudy;
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  e.stopPropagation();
                  window.location.href = project.caseStudy;
                }
              }}
              className="mt-4 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest text-[#a31515] hover:underline"
            >
              Read case study
              <span aria-hidden="true">→</span>
            </span>
            ) : project.github ? (
            <span
              role="link"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(project.github, '_blank', 'noopener,noreferrer');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(project.github, '_blank', 'noopener,noreferrer');
                }
              }}
              className="mt-4 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest text-[#a31515] hover:underline"
            >
              View on GitHub
              <span aria-hidden="true">→</span>
            </span>
            ) : (
            <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest text-gray-400">
              {project.status}
            </span>
            )}
          </Card>
          );
        })}
      </div>
    </section>
  );
};
