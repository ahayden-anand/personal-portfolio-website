import React, { useState } from 'react';
import { Project } from '../types';

// ---------------------------------------------------------------------------
// Curated display data
// ---------------------------------------------------------------------------

const DESCRIPTIONS: Record<string, string> = {
  echoverge:       'AI-powered distress intelligence for proactive emergency response.',
  'serp-oracle':   'Predictive SEO intelligence and competitive search analysis.',
  lectraai:        'Transforming live lectures into intelligent learning experiences.',
  specforge:       'From project ideas to structured software requirements with AI.',
  portfolio:       'Personal developer portfolio built with React, TypeScript and Vite.',
  medcare:         'End-to-end hospital appointment booking system.',
  'restaurant-ui': 'Responsive restaurant web interface with clean visual design.',
  devchat:         'AI-powered chat interface with real-time adaptive responses.',
};

const CARD_LABELS: Record<string, string[]> = {
  echoverge:       ['AI', 'Audio Intelligence', 'Full-Stack'],
  'serp-oracle':   ['AI', 'SEO', 'Full-Stack'],
  lectraai:        ['AI', 'Education', 'Speech-to-Text'],
  specforge:       ['Generative AI', 'Developer Tools'],
  portfolio:       ['React', 'TypeScript', 'Tailwind'],
  medcare:         ['Full-Stack', 'Healthcare', 'MongoDB'],
  'restaurant-ui': ['Frontend', 'Responsive Design'],
  devchat:         ['AI', 'React', 'Express.js'],
};

// ---------------------------------------------------------------------------
// Micro-components
// ---------------------------------------------------------------------------

const ArrowUpRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.4"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Labels: React.FC<{ id: string; stack: string[] }> = ({ id, stack }) => {
  const items = CARD_LABELS[id] ?? stack.slice(0, 3);
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
      {items.map((l, i) => (
        <React.Fragment key={l}>
          {i > 0 && <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">·</span>}
          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            {l}
          </span>
        </React.Fragment>
      ))}
    </div>
  );
};

/** Typographic placeholder for projects without a screenshot */
const Placeholder: React.FC<{ title: string; category?: string }> = ({ title, category }) => (
  <div className="w-full h-full flex flex-col justify-end p-7 bg-zinc-100 dark:bg-zinc-900 select-none">
    {category && (
      <p className="text-[9px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-2">
        {category}
      </p>
    )}
    <p className="text-2xl font-black tracking-tight text-zinc-300 dark:text-zinc-700 leading-tight">
      {title}
    </p>
  </div>
);

/** Subtle browser-chrome frame for real screenshots */
const ScreenFrame: React.FC<{ src: string; alt: string; imgClass?: string }> = ({ src, alt, imgClass = '' }) => (
  <div className="w-full h-full flex flex-col bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
    <div className="flex items-center gap-1.5 px-3 h-7 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
      <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
      <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
      <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
      <span className="ml-2 flex-1 h-2.5 rounded-sm bg-zinc-200 dark:bg-zinc-800 max-w-[110px]" />
    </div>
    <div className="flex-1 overflow-hidden">
      <img src={src} alt={alt} className={`w-full h-full object-cover object-top ${imgClass}`} />
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// ROW 1 — EchoVerge flagship: text left (40%) / visual right (60%)
// ---------------------------------------------------------------------------

const FlagshipCard: React.FC<{ project: Project; index: number; onOpen: () => void }> = ({ project, index, onOpen }) => {
  const [hovered, setHovered] = useState(false);
  const desc = DESCRIPTIONS[project.id] ?? project.problem;
  const idx  = String(index + 1).padStart(2, '0');

  return (
    <div
      role="button" tabIndex={0}
      aria-label={`Open ${project.title} project details`}
      onClick={onOpen}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
      className={[
        'cursor-pointer outline-none rounded-2xl border overflow-hidden transition-colors duration-200',
        hovered ? 'border-accent/40' : 'border-zinc-200 dark:border-zinc-800',
        'bg-white dark:bg-zinc-950',
        'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950',
      ].join(' ')}
    >
      <div className="flex flex-col lg:flex-row min-h-[360px] lg:min-h-[440px]">

        {/* Text panel */}
        <div className="flex flex-col justify-between p-8 lg:p-12 lg:w-[40%] shrink-0
          border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-600">{idx}</span>
              <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">/</span>
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-accent">Flagship</span>
            </div>
            <h3 className="text-[2rem] sm:text-[2.5rem] font-black tracking-tight leading-tight
              text-zinc-900 dark:text-zinc-100 mb-5">
              {project.title}
            </h3>
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[280px]">
              {desc}
            </p>
          </div>
          <div className="flex flex-col gap-5 mt-8">
            <Labels id={project.id} stack={project.stack} />
            <span className={[
              'inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-200',
              hovered ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
            ].join(' ')}>
              Explore Project
              <ArrowUpRight className={hovered ? 'translate-x-0.5 -translate-y-0.5 transition-transform duration-200' : 'transition-transform duration-200'} />
            </span>
          </div>
        </div>

        {/* Visual panel */}
        <div className={[
          'flex-1 min-h-[240px] lg:min-h-0 overflow-hidden',
          'transition-colors duration-200',
          hovered ? 'bg-zinc-50 dark:bg-zinc-900/40' : '',
        ].join(' ')}>
          {project.imageUrl
            ? <ScreenFrame src={project.imageUrl} alt={`${project.title} screenshot`}
                imgClass={hovered ? 'scale-[1.02] transition-transform duration-300' : 'scale-100 transition-transform duration-300'} />
            : <Placeholder title={project.title} category={project.category} />}
        </div>

      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// ROW 2 — SERP Oracle + LectraAI: medium cards side-by-side
// ---------------------------------------------------------------------------

const FeaturedCard: React.FC<{ project: Project; index: number; onOpen: () => void }> = ({ project, index, onOpen }) => {
  const [hovered, setHovered] = useState(false);
  const desc = DESCRIPTIONS[project.id] ?? project.problem;
  const idx  = String(index + 1).padStart(2, '0');

  return (
    <div
      role="button" tabIndex={0}
      aria-label={`Open ${project.title} project details`}
      onClick={onOpen}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
      className={[
        'cursor-pointer outline-none flex flex-col rounded-2xl border overflow-hidden transition-colors duration-200',
        hovered ? 'border-accent/40' : 'border-zinc-200 dark:border-zinc-800',
        'bg-white dark:bg-zinc-950',
        'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950',
      ].join(' ')}
    >
      {/* Visual */}
      <div className="h-[200px] sm:h-[220px] shrink-0 overflow-hidden">
        {project.imageUrl
          ? <ScreenFrame src={project.imageUrl} alt={`${project.title} screenshot`}
              imgClass={hovered ? 'scale-[1.02] transition-transform duration-300' : 'scale-100 transition-transform duration-300'} />
          : <Placeholder title={project.title} category={project.category} />}
      </div>

      {/* Text */}
      <div className="flex flex-col flex-1 justify-between p-7">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-600">{idx}</span>
            <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">/</span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              {(CARD_LABELS[project.id] ?? project.stack).slice(0, 2).join(' · ')}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight text-zinc-900 dark:text-zinc-100 mb-3">
            {project.title}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{desc}</p>
        </div>
        <span className={[
          'mt-6 inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-200',
          hovered ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
        ].join(' ')}>
          Explore Project
          <ArrowUpRight className={hovered ? 'translate-x-0.5 -translate-y-0.5 transition-transform duration-200' : 'transition-transform duration-200'} />
        </span>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// ROW 3 — SpecForge wide: visual left (55%) / text right (45%) — inverse of flagship
// ---------------------------------------------------------------------------

const WideCard: React.FC<{ project: Project; index: number; onOpen: () => void }> = ({ project, index, onOpen }) => {
  const [hovered, setHovered] = useState(false);
  const desc = DESCRIPTIONS[project.id] ?? project.problem;
  const idx  = String(index + 1).padStart(2, '0');

  return (
    <div
      role="button" tabIndex={0}
      aria-label={`Open ${project.title} project details`}
      onClick={onOpen}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
      className={[
        'cursor-pointer outline-none rounded-2xl border overflow-hidden transition-colors duration-200',
        hovered ? 'border-accent/40' : 'border-zinc-200 dark:border-zinc-800',
        'bg-white dark:bg-zinc-950',
        'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950',
      ].join(' ')}
    >
      <div className="flex flex-col lg:flex-row min-h-[300px] lg:min-h-[360px]">

        {/* Visual — left 55% */}
        <div className={[
          'flex-[1.1] min-h-[220px] lg:min-h-0 overflow-hidden',
          'border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800',
        ].join(' ')}>
          {project.imageUrl
            ? <ScreenFrame src={project.imageUrl} alt={`${project.title} screenshot`}
                imgClass={hovered ? 'scale-[1.02] transition-transform duration-300' : 'scale-100 transition-transform duration-300'} />
            : <Placeholder title={project.title} category={project.category} />}
        </div>

        {/* Text — right 45% */}
        <div className="flex flex-col justify-between p-8 lg:p-12 lg:w-[45%] shrink-0">
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-600">{idx}</span>
              <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">/</span>
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">Featured</span>
            </div>
            <h3 className="text-[1.8rem] sm:text-[2.2rem] font-black tracking-tight leading-tight
              text-zinc-900 dark:text-zinc-100 mb-5">
              {project.title}
            </h3>
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {desc}
            </p>
          </div>
          <div className="flex flex-col gap-5 mt-8">
            <Labels id={project.id} stack={project.stack} />
            <span className={[
              'inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-200',
              hovered ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
            ].join(' ')}>
              Explore Project
              <ArrowUpRight className={hovered ? 'translate-x-0.5 -translate-y-0.5 transition-transform duration-200' : 'transition-transform duration-200'} />
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Other Work compact rows
// ---------------------------------------------------------------------------

const OtherWorkRow: React.FC<{
  project: Project;
  globalIndex: number;
  isLast: boolean;
  onOpen: () => void;
}> = ({ project, globalIndex, isLast, onOpen }) => {
  const [hovered, setHovered] = useState(false);
  const labels = CARD_LABELS[project.id] ?? project.stack.slice(0, 3);
  const idx = String(globalIndex).padStart(2, '0');

  return (
    <>
      {globalIndex === 5 && <div className="border-t border-zinc-200 dark:border-zinc-800" />}
      <div
        role="button" tabIndex={0}
        aria-label={`Open ${project.title} project details`}
        onClick={onOpen}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(); } }}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
        className={[
          'relative cursor-pointer outline-none',
          'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset focus-visible:rounded-sm',
        ].join(' ')}
      >
        {/* Teal left bar on hover */}
        <div className={[
          'absolute left-0 top-0 bottom-0 w-[2px] bg-accent transition-opacity duration-200',
          hovered ? 'opacity-100' : 'opacity-0',
        ].join(' ')} aria-hidden="true" />

        {/* Hover bg tint */}
        <div className={[
          'absolute inset-0 bg-[#0d9488]/[0.04] dark:bg-[#0d9488]/[0.05] transition-opacity duration-200',
          hovered ? 'opacity-100' : 'opacity-0',
        ].join(' ')} aria-hidden="true" />

        {/* Desktop layout */}
        <div className="hidden sm:grid sm:grid-cols-[3rem_1fr_auto_1.5rem] sm:gap-x-8 items-center px-5 py-5 relative">
          <span className="text-[10px] font-black tracking-[0.2em] text-zinc-300 dark:text-zinc-700 tabular-nums">{idx}</span>
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100 leading-snug">{project.title}</p>
          </div>
          <div className="flex items-center gap-2">
            {labels.map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">·</span>}
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">{l}</span>
              </React.Fragment>
            ))}
          </div>
          <ArrowUpRight className={[
            'text-zinc-400 dark:text-zinc-600 transition-all duration-200',
            hovered ? 'text-accent translate-x-0.5 -translate-y-0.5' : '',
          ].join(' ')} />
        </div>

        {/* Mobile layout */}
        <div className="sm:hidden px-1 py-5 relative flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600 mb-1">{idx}</p>
            <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-2">{project.title}</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {labels.map((l, i) => (
                <React.Fragment key={l}>
                  {i > 0 && <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">·</span>}
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">{l}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
          <ArrowUpRight className={[
            'shrink-0 mt-1 text-zinc-400 dark:text-zinc-600 transition-all duration-200',
            hovered ? 'text-accent translate-x-0.5 -translate-y-0.5' : '',
          ].join(' ')} />
        </div>
      </div>
      {!isLast && <div className="border-b border-zinc-200 dark:border-zinc-800" />}
      {isLast && <div className="border-b border-zinc-200 dark:border-zinc-800" />}
    </>
  );
};

// ---------------------------------------------------------------------------
// Main export — SelectedWork
// ---------------------------------------------------------------------------

const SelectedWork: React.FC<{ projects: Project[]; onSelectProject: (id: string) => void }> = ({
  projects,
  onSelectProject,
}) => {
  // Split by treatment: featured 4 vs other work
  const FEATURED_IDS = ['echoverge', 'serp-oracle', 'lectraai', 'specforge'];
  const featured = FEATURED_IDS.map(id => projects.find(p => p.id === id)).filter(Boolean) as Project[];
  const otherWork = projects.filter(p => !FEATURED_IDS.includes(p.id));

  const [echoverge, serpOracle, lectraai, specforge] = featured;

  return (
    <section id="work" className="py-24 px-6 bg-white dark:bg-zinc-950" aria-labelledby="work-heading">
      <div className="max-w-6xl mx-auto">

        {/* ── Section header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-3">
              
            </p>
            <h2 id="work-heading"
              className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-none">
              Projects<span className="text-accent">.</span>
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              A selection of products built across AI, full-stack engineering and applied intelligence.
            </p>
          </div>
         
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 mb-8" />

        {/* ── ROW 1: EchoVerge flagship ── */}
        {echoverge && (
          <div className="mb-5">
            <FlagshipCard project={echoverge} index={0} onOpen={() => onSelectProject(echoverge.id)} />
          </div>
        )}

        {/* ── ROW 2: SERP Oracle + LectraAI ── */}
        {(serpOracle || lectraai) && (
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            {serpOracle && (
              <FeaturedCard project={serpOracle} index={1} onOpen={() => onSelectProject(serpOracle.id)} />
            )}
            {lectraai && (
              <FeaturedCard project={lectraai} index={2} onOpen={() => onSelectProject(lectraai.id)} />
            )}
          </div>
        )}

        {/* ── ROW 3: SpecForge wide ── */}
        {specforge && (
          <div className="mb-16">
            <WideCard project={specforge} index={3} onOpen={() => onSelectProject(specforge.id)} />
          </div>
        )}

        {/* ── Other Work ── */}
        {otherWork.length > 0 && (
          <div>
            {/* Sub-header */}
            <div className="flex items-end justify-between mb-0">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-1">
                  Other Work
                </p>
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600">
                0{otherWork.length}
              </p>
            </div>

            {/* Registry rows */}
            <div role="list" aria-label="Other projects">
              {otherWork.map((project, i) => (
                <div key={project.id} role="listitem">
                  <OtherWorkRow
                    project={project}
                    globalIndex={featured.length + 1 + i}
                    isLast={i === otherWork.length - 1}
                    onOpen={() => onSelectProject(project.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default SelectedWork;
