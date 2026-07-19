import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Certification } from '../types';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type FilterKey = 'ALL' | 'AI' | 'Development';

interface FilterOption {
  key: FilterKey;
  label: string;
  count: number;
}

// ---------------------------------------------------------------------------
// Icons (inline SVG helpers — no external deps)
// ---------------------------------------------------------------------------

const ArrowUpRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4 12L12 4M12 4H6M12 4V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={className}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M15 5L5 15M5 5l10 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// ---------------------------------------------------------------------------
// CredentialRow
// ---------------------------------------------------------------------------

interface CredentialRowProps {
  cert: Certification;
  index: number;
  isLast: boolean;
  onClick: () => void;
}

const CredentialRow: React.FC<CredentialRowProps> = ({ cert, index, isLast, onClick }) => {
  const [hovered, setHovered] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const prefersReducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const transition = prefersReducedMotion ? '' : 'transition-all duration-200';

  return (
    <>
      {/* Top border on first row only */}
      {index === 0 && (
        <div className="border-t border-zinc-200 dark:border-zinc-800" />
      )}

      <div
        role="button"
        tabIndex={0}
        aria-label={`View details for ${cert.name} by ${cert.issuer}`}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={[
          'group relative cursor-pointer outline-none',
          'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset focus-visible:rounded-sm',
          transition,
        ].join(' ')}
      >
        {/* Teal left accent bar */}
        <div
          className={[
            'absolute left-0 top-0 bottom-0 w-[2px] bg-accent',
            prefersReducedMotion ? '' : 'transition-opacity duration-200',
            hovered ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
          aria-hidden="true"
        />

        {/* Hover background */}
        <div
          className={[
            'absolute inset-0',
            prefersReducedMotion ? '' : 'transition-opacity duration-200',
            hovered ? 'opacity-100' : 'opacity-0',
            'bg-[#0d9488]/[0.04] dark:bg-[#0d9488]/[0.06]',
          ].join(' ')}
          aria-hidden="true"
        />

        {/* ── DESKTOP layout (md+) ── */}
        <div className="hidden md:grid md:grid-cols-[3rem_1fr_auto_4rem_2rem] md:gap-x-8 items-center px-5 py-7 relative">
          {/* Index */}
          <span className="text-[11px] font-bold tracking-[0.18em] text-zinc-300 dark:text-zinc-700 select-none tabular-nums self-start pt-0.5">
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Main content */}
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-500 mb-1.5">
              {cert.issuerShort ?? cert.issuer.toUpperCase()}
            </p>
            <h3 className="text-[15px] font-bold leading-snug tracking-tight text-zinc-900 dark:text-zinc-100">
              {cert.name}
            </h3>

            {/* "View credential" label — revealed on hover */}
            <p
              className={[
                'text-[10px] font-semibold tracking-[0.1em] uppercase text-accent mt-1',
                prefersReducedMotion ? '' : 'transition-all duration-200',
                hovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1',
              ].join(' ')}
              aria-hidden="true"
            >
              View credential
            </p>
          </div>

          {/* Skills */}
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {cert.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
              >
                {skill}
                <span className="ml-2 text-zinc-300 dark:text-zinc-700 last:hidden">·</span>
              </span>
            ))}
          </div>

          {/* Year */}
          <span className="text-[11px] font-bold tabular-nums text-zinc-400 dark:text-zinc-500 text-right">
            {cert.date}
          </span>

          {/* Arrow */}
          <div className="flex items-center justify-end">
            <ArrowUpRight
              className={[
                'text-zinc-400 dark:text-zinc-600',
                prefersReducedMotion ? '' : 'transition-transform duration-200',
                hovered ? 'text-accent translate-x-0.5 -translate-y-0.5' : '',
              ].join(' ')}
            />
          </div>
        </div>

        {/* ── MOBILE layout (< md) ── */}
        <div className="md:hidden px-1 py-6 relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600 mb-1">
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 mb-2">
                {cert.issuerShort ?? cert.issuer.toUpperCase()}
              </p>
              <h3 className="text-[15px] font-bold leading-snug tracking-tight text-zinc-900 dark:text-zinc-100 mb-3">
                {cert.name}
              </h3>
              <div className="flex items-center gap-1.5 flex-wrap">
                {cert.skills.slice(0, 3).map((skill, si) => (
                  <React.Fragment key={skill}>
                    {si > 0 && (
                      <span className="text-zinc-300 dark:text-zinc-700 text-[10px]">·</span>
                    )}
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
                      {skill}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
              <span className="text-[11px] font-bold tabular-nums text-zinc-400 dark:text-zinc-500">
                {cert.date}
              </span>
              <ArrowUpRight
                className={[
                  'text-zinc-400 dark:text-zinc-600',
                  prefersReducedMotion ? '' : 'transition-transform duration-200',
                  hovered ? 'text-accent translate-x-0.5 -translate-y-0.5' : '',
                ].join(' ')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      {!isLast && (
        <div className="border-b border-zinc-200 dark:border-zinc-800" />
      )}
      {/* Final row gets a closing border */}
      {isLast && (
        <div className="border-b border-zinc-200 dark:border-zinc-800" />
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// CredentialDrawer — side panel detail view
// ---------------------------------------------------------------------------

interface CredentialDrawerProps {
  cert: Certification | null;
  onClose: () => void;
  closeRef: React.RefObject<HTMLButtonElement>;
}

const CredentialDrawer: React.FC<CredentialDrawerProps> = ({ cert, onClose, closeRef }) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  // Trap focus inside drawer
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!cert) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cert, handleKeyDown]);

  const isOpen = !!cert;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={[
          'fixed inset-0 z-40 bg-black/30',
          prefersReducedMotion ? '' : 'transition-opacity duration-250',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={cert ? `${cert.name} credential details` : 'Credential details'}
        className={[
          'fixed right-0 top-0 bottom-0 z-50 w-full max-w-md',
          'bg-white dark:bg-zinc-950',
          'border-l border-zinc-200 dark:border-zinc-800',
          'overflow-y-auto',
          'flex flex-col',
          prefersReducedMotion ? '' : 'transition-transform duration-250 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
      >
        {cert && (
          <>
            {/* Drawer header */}
            <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-zinc-100 dark:border-zinc-900 shrink-0">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-accent">
                Credential Details
              </p>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close credential details"
                className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Certificate image */}
            {cert.imageUrl && (
              <div className="mx-7 mt-7 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shrink-0">
                <img
                  src={cert.imageUrl}
                  alt={`${cert.name} certificate issued by ${cert.issuer}`}
                  className="w-full object-contain max-h-64"
                />
              </div>
            )}

            {/* Drawer body */}
            <div className="px-7 pt-7 pb-10 flex flex-col gap-7 flex-1">
              {/* Issuer */}
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1">
                  Issuer
                </p>
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-zinc-700 dark:text-zinc-300">
                  {cert.issuerShort ?? cert.issuer.toUpperCase()}
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">{cert.issuer}</p>
              </div>

              {/* Credential name */}
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1.5">
                  Certification
                </p>
                <h2 className="text-xl font-bold leading-snug tracking-tight text-zinc-900 dark:text-zinc-100">
                  {cert.name}
                </h2>
              </div>

              {/* Meta row */}
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1">
                    Issue Date
                  </p>
                  <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    {cert.issuedDate ?? cert.date}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1">
                    Category
                  </p>
                  <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    {cert.category}
                  </p>
                </div>
              </div>

              {/* Credential ID */}
              {cert.credentialId && (
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1">
                    Credential ID
                  </p>
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 break-all">
                    {cert.credentialId}
                  </p>
                </div>
              )}

              {/* Skills */}
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-3">
                  Relevant Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-zinc-100 dark:border-zinc-900" />

              {/* CTA */}
              {cert.link && cert.link !== '#' ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-accent hover:text-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  Verify Credential
                  <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-600 font-semibold">
                  Verification link unavailable
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

// ---------------------------------------------------------------------------
// CredentialRegistry — main export
// ---------------------------------------------------------------------------

interface CredentialRegistryProps {
  certifications: Certification[];
}

const INITIAL_VISIBLE = 5;

const CredentialRegistry: React.FC<CredentialRegistryProps> = ({ certifications }) => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('ALL');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [showAll, setShowAll] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const total = certifications.length;
  const aiCount = certifications.filter((c) => c.category === 'AI').length;
  const devCount = certifications.filter((c) => c.category === 'Development').length;

  const filters: FilterOption[] = [
    
  ];

  const filtered =
    activeFilter === 'ALL'
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  // Reset collapse state when filter changes
  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    setShowAll(false);
  };

  const visibleCerts = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const hasMore = filtered.length > INITIAL_VISIBLE;

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (!selectedCert) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Focus the close button
    window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedCert]);

  const handleOpen = (cert: Certification) => setSelectedCert(cert);
  const handleClose = () => setSelectedCert(null);

  return (
    <>
      <section
        id="credentials"
        className="py-28 px-6 bg-white dark:bg-zinc-950"
        aria-labelledby="credentials-heading"
      >
        <div className="max-w-6xl mx-auto">

          {/* ── Section header ── */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-4">
            {/* Left */}
            <div>
              <h2
                id="credentials-heading"
                className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-none"
              >
                Credentials<span className="text-accent">.</span>
              </h2>
              <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
                Selected certifications validating my foundations across artificial intelligence and
                software development.
              </p>
            </div>

            {/* Right — count + editorial filters */}
            <div className="flex flex-col items-start sm:items-end gap-3 shrink-0">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600">
              </p>
              {/* Filter nav */}
              <nav aria-label="Filter credentials by category" className="flex items-center gap-5">
                {filters.map((f, i) => (
                  <React.Fragment key={f.key}>
                      {i > 0 && (
                        <span
                          className="text-zinc-300 dark:text-zinc-700 text-[10px] select-none"
                          aria-hidden="true"
                        >
                          /
                        </span>
                    )}
                    <button
                      onClick={() => handleFilterChange(f.key)}
                      aria-pressed={activeFilter === f.key}
                      className={[
                        'text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-150',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-0.5',
                        activeFilter === f.key
                          ? 'text-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-400 dark:text-zinc-600 hover:text-zinc-600 dark:hover:text-zinc-400',
                      ].join(' ')}
                    >
                      {f.label}
                    </button>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </div>

          {/* Thin header divider */}
          <div className="border-t border-zinc-300 dark:border-zinc-700 mb-0" />

          {/* ── Registry list ── */}
          <div role="list" aria-label="Credential registry">
            {visibleCerts.map((cert, i) => (
              <div key={cert.id} role="listitem">
                <CredentialRow
                  cert={cert}
                  index={i}
                  isLast={i === visibleCerts.length - 1}
                  onClick={() => handleOpen(cert)}
                />
              </div>
            ))}
          </div>

          {/* ── View More / Show Less toggle ── */}
          {hasMore && (
            <div className="flex items-center justify-between mt-6">
              {/* Left: remaining count hint when collapsed */}
              {!showAll && (
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-600">
                </p>
              )}
              {showAll && <span />}

              <button
                onClick={() => setShowAll(prev => !prev)}
                className={[
                  'inline-flex items-center gap-2',
                  'text-[10px] font-black uppercase tracking-[0.2em]',
                  'text-zinc-500 dark:text-zinc-400 hover:text-accent dark:hover:text-accent',
                  'transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-0.5',
                ].join(' ')}
                aria-expanded={showAll}
              >
                {showAll ? (
                  <>
                    Show Less
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 8L6 4L10 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                ) : (
                  <>
                    View All {filtered.length} Credentials
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ── Detail drawer ── */}
      <CredentialDrawer
        cert={selectedCert}
        onClose={handleClose}
        closeRef={closeRef}
      />
    </>
  );
};

export default CredentialRegistry;
