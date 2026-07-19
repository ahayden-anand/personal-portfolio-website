import React, { useState, useRef, useEffect } from 'react';
import { Achievement } from '../types';

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

const TYPE_LABEL: Record<string, string> = {
  Hackathon: 'Hackathon',
  Competition: 'Competition',
  'Professional Recognition': 'Professional',
};

const reduced = () =>
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

// Arrow ↗ icon
const ArrowUpRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.4"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Minus − icon (expanded state)
const MinusIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

// ---------------------------------------------------------------------------
// Animated expand panel (height transition via CSS max-height trick)
// ---------------------------------------------------------------------------

const ExpandPanel: React.FC<{ open: boolean; children: React.ReactNode }> = ({ open, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<string>('0px');

  useEffect(() => {
    if (!ref.current) return;
    if (open) {
      setHeight(`${ref.current.scrollHeight}px`);
      // After transition ends, let height become 'auto' so content reflows
      const id = window.setTimeout(() => setHeight('auto'), 350);
      return () => window.clearTimeout(id);
    } else {
      // Snap from auto → pixel before animating to 0
      if (height === 'auto') setHeight(`${ref.current.scrollHeight}px`);
      requestAnimationFrame(() => setHeight('0px'));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const noAnim = reduced();

  return (
    <div
      ref={ref}
      style={{ height: noAnim ? (open ? 'auto' : '0px') : height }}
      className="overflow-hidden transition-[height] ease-[cubic-bezier(0.22,1,0.36,1)] duration-[320ms]"
      aria-hidden={!open}
    >
      {children}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Image slider — auto-advances, supports 1 or more images
// ---------------------------------------------------------------------------

const ImageSlider: React.FC<{ images: string[]; alt: string }> = ({ images, alt }) => {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef<number | null>(null);
  const noAnim = reduced();

  const goTo = (idx: number) => {
    if (idx === current) return;
    if (noAnim) { setCurrent(idx); return; }
    setFading(true);
    window.setTimeout(() => {
      setCurrent(idx);
      setFading(false);
    }, 220);
  };

  const next = () => goTo((current + 1) % images.length);

  useEffect(() => {
    if (images.length <= 1) return;
    timerRef.current = window.setInterval(next, 3000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, images.length]);

  if (images.length === 0) return null;

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Image — fully visible, no cropping, fills panel */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center p-1.5">
        <img
          key={current}
          src={images[current]}
          alt={`${alt} — image ${current + 1} of ${images.length}`}
          className={[
            'w-full h-full object-contain transition-opacity',
            noAnim ? '' : 'duration-[220ms]',
            fading ? 'opacity-0' : 'opacity-100',
          ].join(' ')}
          style={{ maxHeight: '100%' }}
        />
      </div>

      {/* Dot indicators — only when multiple */}
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 py-2.5 shrink-0
          bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur-sm"
          aria-label="Image navigation">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={e => { e.stopPropagation(); goTo(i); }}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === current}
              className={[
                'rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                i === current
                  ? 'w-5 h-1.5 bg-accent'
                  : 'w-1.5 h-1.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-500',
              ].join(' ')}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface AccordionItemProps {
  achievement: Achievement;
  index: number;
  isExpanded: boolean;
  isLast: boolean;
  onToggle: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  achievement, index, isExpanded, isLast, onToggle,
}) => {
  const [hovered, setHovered] = useState(false);
  const noAnim = reduced();
  const idx = String(index + 1).padStart(2, '0');
  const typeLabel = TYPE_LABEL[achievement.type] ?? achievement.type;

  return (
    <div>
      {/* Top border on first item */}
      {index === 0 && <div className="border-t border-zinc-200 dark:border-zinc-800" />}

      {/* ── Clickable row ── */}
      <button
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${achievement.title}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={[
          'relative w-full text-left cursor-pointer outline-none group',
          'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset focus-visible:rounded-sm',
        ].join(' ')}
      >
        {/* Teal left bar */}
        <div className={[
          'absolute left-0 top-0 bottom-0 w-[2px] bg-accent',
          noAnim ? '' : 'transition-opacity duration-200',
          hovered || isExpanded ? 'opacity-100' : 'opacity-0',
        ].join(' ')} aria-hidden="true" />

        {/* Hover/active bg tint */}
        <div className={[
          'absolute inset-0 bg-[#0d9488]/[0.03] dark:bg-[#0d9488]/[0.05]',
          noAnim ? '' : 'transition-opacity duration-200',
          hovered || isExpanded ? 'opacity-100' : 'opacity-0',
        ].join(' ')} aria-hidden="true" />

        {/* ── Desktop collapsed row ── */}
        <div className="hidden sm:grid sm:grid-cols-[2.5rem_6rem_1fr_auto_1.5rem] sm:gap-x-6 items-center px-5 py-5 relative">
          <span className="text-[10px] font-black tracking-[0.2em] text-zinc-300 dark:text-zinc-700 tabular-nums">
            {idx}
          </span>
          <span className={[
            'text-[9px] font-black uppercase tracking-[0.22em] whitespace-nowrap',
            noAnim ? '' : 'transition-colors duration-200',
            isExpanded ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600 group-hover:text-accent',
          ].join(' ')}>
            {typeLabel}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500 mb-0.5">
              {achievement.organization}
            </p>
            <p className={[
              'text-[14px] font-bold leading-snug',
              noAnim ? '' : 'transition-colors duration-200',
              isExpanded
                ? 'text-zinc-900 dark:text-zinc-100'
                : 'text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-900 dark:group-hover:text-zinc-100',
            ].join(' ')}>
              {achievement.title}
            </p>
          </div>
          <span className="text-[11px] font-bold tabular-nums text-zinc-400 dark:text-zinc-500">
            {achievement.date}
          </span>
          <div className={[
            noAnim ? '' : 'transition-all duration-200',
            hovered || isExpanded ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
            hovered && !isExpanded ? 'translate-x-0.5 -translate-y-0.5' : '',
          ].join(' ')}>
            {isExpanded ? <MinusIcon /> : <ArrowUpRight />}
          </div>
        </div>

        {/* ── Mobile collapsed row ── */}
        <div className="sm:hidden px-1 py-5 relative flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[9px] font-black tracking-[0.2em] text-zinc-300 dark:text-zinc-700">{idx}</span>
              <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">/</span>
              <span className={[
                'text-[9px] font-black uppercase tracking-[0.2em]',
                isExpanded ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
              ].join(' ')}>{typeLabel}</span>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500 mb-0.5">
              {achievement.organization}
            </p>
            <p className="text-[14px] font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
              {achievement.title}
            </p>
          </div>
          <div className={[
            'shrink-0 mt-1',
            noAnim ? '' : 'transition-all duration-200',
            isExpanded ? 'text-accent' : 'text-zinc-400 dark:text-zinc-600',
          ].join(' ')}>
            {isExpanded ? <MinusIcon /> : <ArrowUpRight />}
          </div>
        </div>
      </button>

      {/* ── Expanded panel — in-place premium card ── */}
      <ExpandPanel open={isExpanded}>
        <div className={[
          'mx-0 mb-2 rounded-2xl border overflow-hidden',
          'border-accent/30 bg-white dark:bg-zinc-950',
        ].join(' ')}>
          <div className="flex flex-col lg:flex-row min-h-[220px]">

            {/* Left: content (65%) */}
            <div className="flex-1 p-7 lg:p-10 flex flex-col justify-between">
              <div>
                {/* Header meta */}
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-600">
                    {idx}
                  </span>
                  <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">/</span>
                  <span className="text-[9px] font-black uppercase tracking-[0.22em] text-accent">
                    {typeLabel}
                  </span>
                  <span className="ml-auto text-[10px] font-bold tabular-nums text-zinc-400 dark:text-zinc-600">
                    {achievement.date}
                  </span>
                </div>

                {/* Organisation */}
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-500 mb-2">
                  {achievement.organization}
                </p>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight
                  text-zinc-900 dark:text-zinc-100 mb-2">
                  {achievement.title}
                </h3>

                {/* Achievement label */}
                <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 max-w-sm">
                  {achievement.achievementLabel}
                </p>

                {/* Description */}
                <p className="text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
                  {achievement.description}
                </p>
              </div>

              <div className="flex flex-col gap-4 mt-6">
                {/* Skills */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {achievement.skills.map((s, i) => (
                    <React.Fragment key={s}>
                      {i > 0 && <span className="text-zinc-300 dark:text-zinc-700 text-[9px]">·</span>}
                      <span className="text-[9px] font-black uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                        {s}
                      </span>
                    </React.Fragment>
                  ))}
                </div>

                {/* CTA */}
                {achievement.proofUrl && (
                  <a
                    href={achievement.proofUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={e => e.stopPropagation()}
                    className="group inline-flex items-center gap-1.5 text-[10px] font-black uppercase
                      tracking-[0.2em] text-accent hover:text-accent transition-colors duration-200
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm w-fit"
                  >
                    View Details
                    <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Right: visual — auto-sliding images or typographic fallback (45%) */}
            <div className="hidden lg:flex items-stretch justify-center
              w-[45%] shrink-0 border-l border-zinc-100 dark:border-zinc-900
              bg-zinc-50 dark:bg-zinc-900/40 overflow-hidden min-h-[280px]"
              aria-hidden={!(achievement.certificateUrls?.length || achievement.certificateUrl)}
            >
              {(() => {
                // Resolve image list: prefer certificateUrls, fall back to certificateUrl
                const imgs: string[] = achievement.certificateUrls?.length
                  ? achievement.certificateUrls
                  : achievement.certificateUrl
                  ? [achievement.certificateUrl]
                  : [];

                if (imgs.length > 0) {
                  return <ImageSlider images={imgs} alt={achievement.title} />;
                }

                // No images — typographic identity
                return (
                  <div className="flex flex-col items-center justify-center text-center px-6 select-none h-full" aria-hidden="true">
                    {achievement.editorialStat ? (
                      <>
                        <p className="text-[5rem] xl:text-[6rem] font-black tracking-tighter leading-none text-zinc-200 dark:text-zinc-800">
                          {achievement.editorialStat}
                        </p>
                        <p className="text-[9px] font-black uppercase tracking-[0.28em] text-accent mt-2">
                          {achievement.editorialStatLabel ?? 'Finalist'}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-[4.5rem] xl:text-[5.5rem] font-black tracking-tighter leading-none
                          text-zinc-200 dark:text-zinc-800">
                          {achievement.organization.split(' ')[0].slice(0, 2).toUpperCase()}
                        </p>
                        <p className="text-[9px] font-black uppercase tracking-[0.28em]
                          text-zinc-300 dark:text-zinc-700 mt-1">
                          {TYPE_LABEL[achievement.type] ?? achievement.type}
                        </p>
                      </>
                    )}
                  </div>
                );
              })()}
            </div>

          </div>
        </div>
      </ExpandPanel>

      {/* Bottom divider */}
      <div className="border-b border-zinc-200 dark:border-zinc-800" />
    </div>
  );
};

// ---------------------------------------------------------------------------
// AchievementLedger — main export
// ---------------------------------------------------------------------------

interface AchievementLedgerProps {
  achievements: Achievement[];
}

const AchievementLedger: React.FC<AchievementLedgerProps> = ({ achievements }) => {
  const [expandedId, setExpandedId] = useState<string | null>(
    achievements.length > 0 ? achievements[0].id : null
  );

  const toggle = (id: string) =>
    setExpandedId(prev => (prev === id ? null : id));

  return (
    <section
      id="achievements"
      className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/50"
      aria-labelledby="achievements-heading"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <h2
              id="achievements-heading"
              className="text-4xl sm:text-5xl font-black tracking-tight
                text-zinc-900 dark:text-zinc-100 leading-none"
            >
              Achievements<span className="text-accent">.</span>
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
              Milestones earned through competitions, hackathons, and professional work.
            </p>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 shrink-0">
            {String(achievements.length).padStart(2, '0')} Highlights
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-300 dark:border-zinc-700 mb-0" />

        {/* Accordion list */}
        <div role="list" aria-label="Achievement index">
          {achievements.map((a, i) => (
            <div key={a.id} role="listitem">
              <AccordionItem
                achievement={a}
                index={i}
                isExpanded={expandedId === a.id}
                isLast={i === achievements.length - 1}
                onToggle={() => toggle(a.id)}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AchievementLedger;
