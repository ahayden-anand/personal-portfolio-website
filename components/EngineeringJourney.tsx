import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Experience } from '../types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const prefersReduced = () =>
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

const STATUS_META: Record<string, { label: string; dot: string }> = {
  current:   { label: 'Current',   dot: 'bg-accent' },
  'part-time': { label: 'Part-Time', dot: 'bg-accent' },
  completed: { label: 'Completed', dot: 'bg-transparent border-2 border-zinc-400 dark:border-zinc-600' },
};

// ---------------------------------------------------------------------------
// Left navigator item
// ---------------------------------------------------------------------------

interface NavItemProps {
  exp: Experience;
  index: number;
  isActive: boolean;
  isLast: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ exp, index, isActive, isLast, onClick }) => {
  const meta = STATUS_META[exp.status] ?? STATUS_META.completed;
  const idx  = String(index + 1).padStart(2, '0');

  return (
    <div className="relative">
      {/* Subtle vertical connector line */}
      {!isLast && (
        <div className="absolute left-[7px] top-6 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
      )}

      <button
        onClick={onClick}
        aria-current={isActive ? 'true' : undefined}
        className={[
          'group relative w-full text-left flex items-start gap-4 py-4 pr-2 outline-none',
          'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm',
          'transition-colors duration-200',
        ].join(' ')}
      >
        {/* Status dot */}
        <div className="shrink-0 mt-[3px] relative z-10">
          <span className={[
            'block w-3.5 h-3.5 rounded-full',
            isActive ? 'bg-accent' : meta.dot,
            'transition-colors duration-200',
          ].join(' ')} />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={[
              'text-[9px] font-black tracking-[0.25em] tabular-nums',
              isActive ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
            ].join(' ')}>
              {idx}
            </span>
            {exp.status !== 'completed' && (
              <span className={[
                'text-[8px] font-black uppercase tracking-[0.2em] px-1.5 py-0.5 rounded',
                isActive
                  ? 'bg-accent/10 text-accent'
                  : 'text-zinc-400 dark:text-zinc-600',
              ].join(' ')}>
                {meta.label}
              </span>
            )}
          </div>

          <p className={[
            'text-[13px] font-bold leading-snug transition-colors duration-200',
            isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-500 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300',
          ].join(' ')}>
            {exp.company}
          </p>

          {exp.product && (
            <p className={[
              'text-[11px] font-semibold transition-colors duration-200',
              isActive ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-500',
            ].join(' ')}>
              {exp.product}
            </p>
          )}
        </div>

        {/* Active teal bar */}
        {isActive && (
          <div className="absolute right-0 top-2 bottom-2 w-[2px] bg-accent rounded-full" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Right — Experience content panel
// ---------------------------------------------------------------------------

interface ContentPanelProps {
  exp: Experience;
  index: number;
}

const ContentPanel: React.FC<ContentPanelProps> = ({ exp, index }) => {
  const meta = STATUS_META[exp.status] ?? STATUS_META.completed;
  const idx  = String(index + 1).padStart(2, '0');

  return (
    <div>
      {/* ── Header ── */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-[9px] font-black uppercase tracking-[0.28em] text-accent">{idx}</span>
          <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">/</span>
          {exp.status !== 'completed' && (
            <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.22em] text-accent">
              <span className={['w-1.5 h-1.5 rounded-full', meta.dot].join(' ')} />
              {meta.label}
            </span>
          )}
          <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-600">
            {exp.period}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-zinc-900 dark:text-zinc-100 mb-1">
          {exp.role}
        </h3>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-lg font-bold text-accent">{exp.company}</span>
          {exp.product && (
            <>
              <span className="text-zinc-300 dark:text-zinc-700 text-sm">·</span>
              <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{exp.product}</span>
            </>
          )}
        </div>
      </div>

      {/* ── Summary ── */}
      <p className="text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl">
        {exp.summary}
      </p>

      {/* ── Context strip ── */}
      {exp.context.length > 0 && (
        <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8 pb-8 border-b border-zinc-200 dark:border-zinc-800">
          {exp.context.map(c => (
            <div key={c.key}>
              <p className="text-[8px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-0.5">
                {c.key}
              </p>
              <p className="text-[12px] font-bold text-zinc-700 dark:text-zinc-300">
                {c.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ── Engineering highlights ── */}
      {exp.highlights.length > 0 && (
        <div className="space-y-5 mb-8">
          {exp.highlights.map((h, i) => (
            <div key={h.label} className="flex gap-4">
              <span className="text-[9px] font-black tracking-[0.22em] text-zinc-300 dark:text-zinc-700 tabular-nums mt-0.5 shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-0.5">
                  {h.label}
                </p>
                <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {h.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Recognition callout ── */}
      {exp.recognition && (
        <div className="mb-8 flex items-start gap-3 px-4 py-3
          border-l-2 border-accent/40
          bg-accent/[0.03] dark:bg-accent/[0.05] rounded-r-lg">
          <div>
            <p className="text-[8px] font-black uppercase tracking-[0.28em] text-accent mb-0.5">
              Recognition
            </p>
            <p className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300 leading-snug">
              {exp.recognition}
            </p>
          </div>
        </div>
      )}

      {/* ── Tech footer ── */}
      <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
        {exp.coreStack.length > 0 && (
          <div>
            <p className="text-[8px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-2">
              Core Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {exp.coreStack.map(t => (
                <span key={t}
                  className="text-[10px] font-bold uppercase tracking-[0.12em]
                    px-2.5 py-1 rounded
                    border border-zinc-200 dark:border-zinc-800
                    text-zinc-600 dark:text-zinc-400
                    hover:border-accent/40 hover:text-accent
                    transition-colors duration-150">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {exp.integrations && exp.integrations.length > 0 && (
          <div>
            <p className="text-[8px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-2">
              Integrations
            </p>
            <p className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
              {exp.integrations.join(' · ')}
            </p>
          </div>
        )}
      </div>

      {/* ── Optional work link ── */}
      {exp.workUrl && (
        <div className="mt-6">
          <a
            href={exp.workUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2
              text-[10px] font-black uppercase tracking-[0.2em]
              text-accent hover:text-accent transition-colors duration-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            {exp.workUrlLabel ?? 'View Work'}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5"
                stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Mobile accordion item
// ---------------------------------------------------------------------------

const AccordionItem: React.FC<{
  exp: Experience;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ exp, index, isOpen, onToggle }) => {
  const meta = STATUS_META[exp.status] ?? STATUS_META.completed;
  const idx  = String(index + 1).padStart(2, '0');

  return (
    <div className={[
      'border rounded-xl overflow-hidden transition-colors duration-200',
      isOpen
        ? 'border-accent/30 bg-white dark:bg-zinc-950'
        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950',
    ].join(' ')}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left px-5 py-5 flex items-start gap-4 outline-none
          focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset focus-visible:rounded-xl"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[9px] font-black tracking-[0.25em] text-accent">{idx}</span>
            {exp.status !== 'completed' && (
              <span className="inline-flex items-center gap-1 text-[8px] font-black uppercase tracking-[0.2em] text-accent">
                <span className={['w-1.5 h-1.5 rounded-full', meta.dot].join(' ')} />
                {meta.label}
              </span>
            )}
            <span className="ml-auto text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-600">
              {exp.period}
            </span>
          </div>
          <p className="text-base font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-snug">
            {exp.role}
          </p>
          <p className="text-[12px] font-bold text-accent mt-0.5">
            {exp.company}{exp.product ? ` · ${exp.product}` : ''}
          </p>
        </div>
        <div className={[
          'shrink-0 mt-1 transition-transform duration-200',
          isOpen ? 'rotate-180' : '',
        ].join(' ')} aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-6 border-t border-zinc-100 dark:border-zinc-900">
          <div className="pt-5">
            <ContentPanel exp={exp} index={index} />
          </div>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// EngineeringJourney — main export
// ---------------------------------------------------------------------------

interface EngineeringJourneyProps {
  experiences: Experience[];
}

const EngineeringJourney: React.FC<EngineeringJourneyProps> = ({ experiences }) => {
  const [activeId, setActiveId] = useState(experiences[0]?.id ?? '');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [openMobile, setOpenMobile] = useState<string>(experiences[0]?.id ?? '');
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const reduced = prefersReduced();

  const activeExp   = experiences.find(e => e.id === activeId) ?? experiences[0];
  const activeIndex = experiences.findIndex(e => e.id === activeId);

  // Smooth content transition when switching
  const switchActive = useCallback((id: string) => {
    if (id === activeId) return;
    if (reduced) { setActiveId(id); return; }
    setIsTransitioning(true);
    window.setTimeout(() => {
      setActiveId(id);
      setIsTransitioning(false);
    }, 180);
  }, [activeId, reduced]);

  // Scroll-linked active state on desktop (IntersectionObserver on section anchors)
  useEffect(() => {
    const nodes = Object.entries(sectionRefs.current).filter(([, el]) => !!el);
    if (nodes.length === 0) return;

    const obs = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          const id = (top.target as HTMLElement).dataset.expId;
          if (id) setActiveId(id);
        }
      },
      { threshold: 0.4 }
    );

    nodes.forEach(([, el]) => { if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const dateRange = `${experiences.at(-1)?.period.split(/[-–]/)[0].trim()} — Present`;

  return (
    <section id="journey" className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/40"
      aria-labelledby="journey-heading">
      <div className="max-w-6xl mx-auto">

        {/* ── Section header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 id="journey-heading"
              className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-none">
              Experience<span className="text-accent">.</span>
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              Building real-world products across software engineering, full-stack development, and applied AI.
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600">
            </p>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-300 dark:border-zinc-700 mb-10" />

        {/* ── DESKTOP: sticky two-column ── */}
        <div className="hidden lg:flex gap-12 xl:gap-16 items-start">

          {/* Left: sticky navigator */}
          <nav aria-label="Experience navigation"
            className="w-52 xl:w-60 shrink-0 sticky top-28 self-start">
            <div className="space-y-1">
              {experiences.map((exp, i) => (
                <NavItem
                  key={exp.id}
                  exp={exp}
                  index={i}
                  isActive={exp.id === activeId}
                  isLast={i === experiences.length - 1}
                  onClick={() => switchActive(exp.id)}
                />
              ))}
            </div>
          </nav>

          {/* Right: content panel */}
          <div className="flex-1 min-w-0">
            <div
              ref={contentRef}
              className={[
                'transition-all',
                reduced ? '' : 'duration-200',
                isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0',
              ].join(' ')}
            >
              {activeExp && <ContentPanel exp={activeExp} index={activeIndex} />}
            </div>
          </div>

        </div>

        {/* ── TABLET: same two-column but narrower ── */}
        <div className="hidden md:flex lg:hidden gap-8 items-start">
          <nav aria-label="Experience navigation" className="w-44 shrink-0 sticky top-24 self-start">
            <div className="space-y-1">
              {experiences.map((exp, i) => (
                <NavItem
                  key={exp.id}
                  exp={exp}
                  index={i}
                  isActive={exp.id === activeId}
                  isLast={i === experiences.length - 1}
                  onClick={() => switchActive(exp.id)}
                />
              ))}
            </div>
          </nav>
          <div className="flex-1 min-w-0">
            <div className={[
              'transition-all',
              reduced ? '' : 'duration-200',
              isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0',
            ].join(' ')}>
              {activeExp && <ContentPanel exp={activeExp} index={activeIndex} />}
            </div>
          </div>
        </div>

        {/* ── MOBILE: accordion ── */}
        <div className="md:hidden space-y-3">
          {experiences.map((exp, i) => (
            <AccordionItem
              key={exp.id}
              exp={exp}
              index={i}
              isOpen={openMobile === exp.id}
              onToggle={() => setOpenMobile(prev => prev === exp.id ? '' : exp.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default EngineeringJourney;
