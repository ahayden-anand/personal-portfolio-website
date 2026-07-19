
import React, { useState, useEffect, useRef } from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { AIAssistant } from './components/AIAssistant';
import CredentialRegistry from './components/CredentialRegistry';
import SelectedWork from './components/SelectedWork';
import AchievementLedger from './components/AchievementLedger';
import EngineeringJourney from './components/EngineeringJourney';
import { 
  PERSONAL_INFO, 
  PROJECTS, 
  INTERNSHIP_PROJECTS,
  SKILLS, 
  EXPERIENCES, 
  CERTIFICATIONS,
  EDUCATION,
  ACHIEVEMENTS
} from './constants';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const accessKey = (import.meta as ImportMeta & { env: Record<string, string> }).env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      console.warn('[Contact] VITE_WEB3FORMS_ACCESS_KEY is not configured.');
      setFormStatus('error');
      return;
    }

    setFormStatus('sending');

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      // Web3Forms required fields
      formData.set('access_key', accessKey);
      formData.set('subject', `New Portfolio Contact — Hayden Anand: ${formData.get('subject') ?? 'No subject'}`);
      formData.set('from_name', String(formData.get('from_name') ?? ''));

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data: { success: boolean; message?: string } = await response.json();

      if (data.success) {
        setFormStatus('sent');
        form.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'work', 'journey', 'contact'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
      if (event.key !== 'Tab' || !modalRef.current || !selectedProject) return;

      const focusable = Array.from(modalRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    window.setTimeout(() => modalCloseRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedProject]);



  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-accent/30 selection:text-accent font-sans transition-colors duration-500">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 glass border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-2xl font-black tracking-tighter">HA<span className="text-accent">.</span></a>
          <div className="flex items-center gap-6 md:gap-10 text-[13px] uppercase tracking-widest font-bold text-zinc-500 dark:text-zinc-400">
            <a href="#about" className={`hover:text-accent transition-colors ${activeSection === 'about' ? 'text-accent' : ''}`}>About</a>
            <a href="#work" className={`hover:text-accent transition-colors hidden sm:block ${activeSection === 'work' ? 'text-accent' : ''}`}>Projects</a>
            <a href="#journey" className={`hover:text-accent transition-colors hidden md:block ${activeSection === 'journey' ? 'text-accent' : ''}`}>Experience</a>
            <a href="#contact" className={`hover:text-accent transition-colors px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all ${activeSection === 'contact' ? 'bg-accent/10 border-accent/30 text-accent' : ''}`}>Contact</a>
            <ThemeToggle darkMode={darkMode} toggle={() => setDarkMode(!darkMode)} />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero" className="relative px-6 overflow-hidden flex items-center"
        style={{ minHeight: 'calc(100svh - 80px)', paddingTop: 'clamp(2rem, 4vh, 4rem)', paddingBottom: 'clamp(2rem, 4vh, 4rem)' }}>

        {/* ── Ambient glow behind portrait (desktop only) ── */}
        <div
          className="pointer-events-none absolute right-[6%] top-[10%] w-[360px] h-[360px] rounded-full opacity-25 dark:opacity-15 blur-[80px]"
          style={{ background: 'radial-gradient(circle, #0d948840 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto w-full">

          {/* ── Top micro-label ── */}
          <div className="hero-animate hero-fade hero-d1 flex items-center gap-3 mb-6">
            <span className="text-[9px] font-black uppercase tracking-[0.32em] text-accent"></span>
            <div className="h-px flex-1 max-w-[48px] bg-accent/30" aria-hidden="true" />
          </div>

          {/* ── Main grid: name+content / portrait ── */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.7fr)_minmax(220px,0.75fr)] lg:grid-cols-[minmax(0,1.7fr)_minmax(240px,0.75fr)] gap-y-8 gap-x-10 xl:gap-x-14 items-center">

            {/* ── LEFT: identity stack ── */}
            <div className="min-w-0">
              {/* Name — nowrap + vw clamp keeps it on one line on desktop */}
                <h1
                  className="hero-animate hero-d2 font-black leading-[1] text-zinc-900 dark:text-zinc-50 mb-5 whitespace-nowrap"
                  style={{ fontSize: 'clamp(2.8rem, 5.6vw, 6.8rem)', letterSpacing: '-0.055em' }}
                >
                  {PERSONAL_INFO.name}
                </h1>

                {/* Tagline */}
                <p
                  className="hero-animate hero-d3 font-semibold leading-snug text-zinc-800 dark:text-zinc-200 mb-3"
                  style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)', maxWidth: '40rem' }}
                >
                  {PERSONAL_INFO.role}<span className="text-accent">.</span>
                </p>

                {/* Thin divider */}
                <div className="hero-animate hero-d3 h-px w-10 bg-zinc-300 dark:bg-zinc-700 mb-3" aria-hidden="true" />

                {/* Role metadata */}
                <p
                  className="hero-animate hero-d3 font-black uppercase text-zinc-400 dark:text-zinc-500 mb-5"
                  style={{ fontSize: 'clamp(0.58rem, 0.7vw, 0.72rem)', letterSpacing: '0.16em' }}
                >
                  Software Developer
                  <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                  Full-Stack Developer
                  <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
                  Building AI-Powered Applications
                </p>

                {/* Description */}
                <p
                  className="hero-animate hero-d4 leading-[1.7] text-zinc-600 dark:text-zinc-400 mb-6"
                  style={{ fontSize: 'clamp(0.82rem, 0.95vw, 0.94rem)', maxWidth: '46rem' }}
                >
                  {PERSONAL_INFO.valueProp}
                </p>

                {/* ── CTAs ── */}
                <div className="hero-animate hero-d5 flex flex-wrap gap-3 mb-6">
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-[11px] font-black uppercase tracking-[0.14em] rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
                  >
                    Explore Projects
                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                  <a
                    href="./A HAYDEN ANAND.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-300 dark:border-zinc-700 hover:border-accent/60 hover:bg-accent/[0.05] text-zinc-700 dark:text-zinc-300 hover:text-accent text-[11px] font-black uppercase tracking-[0.14em] rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
                  >
                    View Resume
                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>

              {/* ── Connect rail ── */}
              <div className="hero-animate hero-d6 mt-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 shrink-0">Connect</span>
                  <div className="h-px w-4 bg-zinc-300 dark:bg-zinc-700 shrink-0" aria-hidden="true" />

                  <a href="https://www.linkedin.com/in/hayden-anand" target="_blank" rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    LinkedIn
                    <svg className="w-2 h-2 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 8L8 2M8 2H4M8 2V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                  <span className="text-zinc-200 dark:text-zinc-800 text-[10px]" aria-hidden="true">/</span>

                  <a href="https://github.com/ahayden-anand" target="_blank" rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    GitHub
                    <svg className="w-2 h-2 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 8L8 2M8 2H4M8 2V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                  <span className="text-zinc-200 dark:text-zinc-800 text-[10px]" aria-hidden="true">/</span>

                  <a href="https://leetcode.com/u/bwzNb9LUFb/" target="_blank" rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.19 3.12a1.6 1.6 0 0 0-2.26 0L1.61 13.44a1.6 1.6 0 0 0 0 2.26l6.19 6.19a1.6 1.6 0 0 0 2.26-2.26l-5.06-5.06 9.19-9.19a1.6 1.6 0 0 0 0-2.26ZM10.8 8.97a1.6 1.6 0 0 0-2.26 0l-4.47 4.47a1.6 1.6 0 0 0 0 2.26 1.6 1.6 0 0 0 2.26 0l4.47-4.47a1.6 1.6 0 0 0 0-2.26Zm2.24 4.02a1.2 1.2 0 1 0 0 2.4h8.15a1.2 1.2 0 1 0 0-2.4h-8.15Z"/></svg>
                    LeetCode
                    <svg className="w-2 h-2 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 8L8 2M8 2H4M8 2V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                  <span className="text-zinc-200 dark:text-zinc-800 text-[10px]" aria-hidden="true">/</span>

                  <a href={`mailto:${PERSONAL_INFO.email}`}
                    className="group inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    Email
                    <svg className="w-2 h-2 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 8L8 2M8 2H4M8 2V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                </div>
              </div>
            </div>{/* end LEFT column */}

            {/* ── RIGHT: portrait ── */}
            <div className="hero-animate hero-d7 hidden md:flex justify-end pt-1">
              <div className="relative shrink-0" style={{ width: 'clamp(220px, 20vw, 290px)', aspectRatio: '5/6' }}>

                {/* Editorial micro-label above */}
                <p className="absolute -top-5 left-0 text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 select-none" aria-hidden="true">
                </p>

                {/* Corner markers */}
                <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-zinc-400 dark:border-zinc-600 pointer-events-none" aria-hidden="true" />
                <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-zinc-400 dark:border-zinc-600 pointer-events-none" aria-hidden="true" />
                <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-zinc-400 dark:border-zinc-600 pointer-events-none" aria-hidden="true" />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-zinc-400 dark:border-zinc-600 pointer-events-none" aria-hidden="true" />

                {/* Portrait */}
                <div className="w-full h-full rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-zinc-900/10">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={`${PERSONAL_INFO.name} — Software Developer`}
                    className="w-full h-full object-cover object-top"
                    width="290"
                    height="348"
                  />
                </div>

                {/* Editorial micro-label below */}
                <p className="absolute -bottom-5 right-0 text-[8px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 select-none" aria-hidden="true">
                </p>
              </div>
            </div>

          </div>{/* end main grid */}
        </div>{/* end max-w container */}
      </header>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto">

          {/* ── Header ── */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-600 mb-3"></p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight leading-none text-zinc-900 dark:text-zinc-100">
                About Me<span className="text-accent">.</span>
              </h2>
              <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
                Software developer building full-stack and AI-powered products around real-world problems.
              </p>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 shrink-0">
            
            </p>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 mb-12" />

          {/* ── Two-column body ── */}
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">

            {/* ── LEFT: bio + education ── */}
            <div>
              {/* Bio */}
              <div className="mb-10">
                <p className="text-[9px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-4">
                  01 / Profile
                </p>
                <p className="text-[15px] leading-[1.8] text-zinc-600 dark:text-zinc-400 font-normal">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Education */}
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-6">
                  02 / Education
                </p>
                <div className="space-y-7">
                  {EDUCATION.map(edu => (
                    <div key={edu.id} className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-5 hover:border-accent/50 transition-colors duration-200">
                      <p className="text-[9px] font-black uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600 mb-1">
                        {edu.period}
                      </p>
                      <p className="text-[15px] font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-1">
                        {edu.degree}
                      </p>
                      <p className="text-[12px] font-semibold text-accent mb-2">{edu.institution}</p>
                      {edu.details && (
                        <p className="text-[13px] text-zinc-500 dark:text-zinc-500 leading-relaxed">{edu.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT: capability matrix ── */}
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.28em] text-zinc-400 dark:text-zinc-600 mb-6">
                SKILLS
              </p>
              <div className="space-y-0">
                {SKILLS.map((cat, idx) => (
                  <div key={idx} className="group">
                    <div className="flex items-start gap-6 py-5 border-b border-zinc-100 dark:border-zinc-900 last:border-0">
                      <div className="shrink-0 w-28">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600 group-hover:text-accent transition-colors duration-200">
                          {cat.title}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 flex-1">
                        {cat.skills.map((skill, sIdx) => (
                          <React.Fragment key={skill}>
                            {sIdx > 0 && (
                              <span className="text-zinc-300 dark:text-zinc-700 text-[11px] self-center">·</span>
                            )}
                            <span className="text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                              {skill}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <EngineeringJourney experiences={EXPERIENCES} />

      {/* Projects Section */}
      <SelectedWork projects={PROJECTS} onSelectProject={setSelectedProject} />

     

      

      {/* Certifications Section - Credential Registry */}
      <CredentialRegistry certifications={CERTIFICATIONS} />

      {/* Achievements Section */}
      <AchievementLedger achievements={ACHIEVEMENTS} />

      {/* Professional Contact Section */}
      <section id="contact" className="py-32 px-6 relative bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-6xl font-bold tracking-tight">Get In Touch</h2>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Have a project in mind or want to collaborate? I'd love to hear from you. Reach out through any of these channels.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-1">Email</p>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-lg font-bold text-zinc-900 dark:text-white hover:text-accent transition-colors break-all">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-1">Phone</p>
                    <p className="text-lg font-bold text-zinc-900 dark:text-white">{PERSONAL_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                    <div className="w-3 h-3 rounded-full bg-current animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-1">Availability</p>
                    <p className="text-lg font-bold text-zinc-900 dark:text-white">Open to internships & collaboration</p>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="pt-4">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">Interested In</p>
                <div className="flex flex-wrap gap-2">
                  {['Internships', 'Technical Research', 'Open Source','Collaborations'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-lg text-xs font-semibold text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              {formStatus === 'sent' ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/10 border border-accent/20">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-lg">Thank you for reaching out. I'll get back to you soon.</p>
                  <button onClick={() => setFormStatus('idle')} className="text-accent font-bold hover:underline text-sm">
                    Send another message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleContactSubmit} className="space-y-6">
                  {/* Botcheck — hidden, Web3Forms spam protection */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 ml-1">Full Name</label>
                    <div className="relative group">
                      <input 
                        required 
                        type="text" 
                        name="from_name"
                        className="w-full px-6 py-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-transparent focus:border-accent focus:bg-white dark:focus:bg-zinc-900 transition-all outline-none font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                      />
                      <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 ml-1">Email</label>
                      <div className="relative group">
                        <input 
                          required 
                          type="email" 
                          name="from_email"
                          className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-transparent focus:border-accent focus:bg-white dark:focus:bg-zinc-900 transition-all outline-none font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                        />
                        <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 ml-1">Phone</label>
                      <div className="relative group">
                        <input 
                          type="tel" 
                          name="phone"
                          className="w-full px-4 py-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-transparent focus:border-accent focus:bg-white dark:focus:bg-zinc-900 transition-all outline-none font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                        />
                        <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 ml-1">Subject</label>
                    <div className="relative group">
                      <input 
                        required 
                        type="text" 
                        name="subject"
                        className="w-full px-6 py-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-transparent focus:border-accent focus:bg-white dark:focus:bg-zinc-900 transition-all outline-none font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                      />
                      <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 ml-1">Message</label>
                    <div className="relative group">
                      <textarea 
                        required 
                        rows={4} 
                        name="message"
                        className="w-full px-6 py-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-transparent focus:border-accent focus:bg-white dark:focus:bg-zinc-900 transition-all outline-none font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 resize-none"
                      ></textarea>
                      <div className="absolute inset-0 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity"></div>
                    </div>
                  </div>

                  {/* Inline error feedback */}
                  {formStatus === 'error' && (
                    <div role="alert" aria-live="assertive"
                      className="flex items-start gap-3 px-4 py-3 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 text-sm font-medium">
                      <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>
                        Unable to send your message right now. Please try again or{' '}
                        <a href={`mailto:${PERSONAL_INFO.email}`}
                          className="underline underline-offset-2 hover:text-red-900 dark:hover:text-red-300 transition-colors">
                          contact me directly by email
                        </a>.
                      </span>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={formStatus === 'sending'}
                    className="w-full px-8 py-3.5 bg-accent hover:bg-accent-hover text-white font-bold rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-3 shadow-lg shadow-accent/30 hover:shadow-accent/40 active:scale-95"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Sending...
                      </>
                    ) : formStatus === 'error' ? (
                      <>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Failed to send
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
          <div className="md:col-span-2 space-y-6">
            <a href="#" className="text-3xl font-black tracking-tighter">HA<span className="text-accent">.</span></a>
            <p className="text-zinc-500 max-w-sm leading-relaxed font-medium">
               Building intelligent systems and scalable digital experiences. I am eager to grow as a developer, collaborate with like-minded professionals, and contribute meaningfully to innovative and impactful projects.

  
            </p>
            <div className="flex gap-5">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-accent transition-all hover:-translate-y-1" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </a>
              <a href={PERSONAL_INFO.linkedIn} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-accent transition-all hover:-translate-y-1" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Sitemap</h4>
            <nav className="flex flex-col gap-4 text-sm font-bold text-zinc-600 dark:text-zinc-400">
              <a href="#about" className="hover:text-accent transition-colors">Career Overview</a>
              <a href="#work" className="hover:text-accent transition-colors">Selected Projects</a>
              <a href="#journey" className="hover:text-accent transition-colors">Professional Journey</a>
              <a href="#contact" className="hover:text-accent transition-colors">Connect</a>
            </nav>
          </div>
          <div className="space-y-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Contact Details</h4>
            <div className="flex flex-col gap-4">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-accent transition-colors flex items-center gap-3">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {PERSONAL_INFO.email}
              </a>
              <div className="text-sm font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-3">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {PERSONAL_INFO.phone}
              </div>
              <a href="#" className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-lg text-xs font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all w-fit group/btn">
                <svg className="w-4 h-4 transition-transform group-hover/btn:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Download Resume PDF
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-20 pt-10 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 italic">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. Karunya Institute of Technology and Sciences.
          </p>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-6 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200" onClick={() => setSelectedProject(null)}>
          <div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="w-full max-w-[60rem] max-h-[92dvh] overflow-y-auto rounded-[18px] border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950 sm:max-h-[90vh] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const project = PROJECTS.find(p => p.id === selectedProject) || INTERNSHIP_PROJECTS.find(p => p.id === selectedProject);
              if (!project) return null;
              
              return (
                <div className="p-5 sm:p-7 md:p-9">
                  <header className="flex items-start justify-between gap-5">
                    <div className="min-w-0">
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-accent">{project.category || project.treatment || 'Project Case Study'}</p>
                      <h2 id="project-modal-title" className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-3xl">{project.title}</h2>
                    </div>
                    <button ref={modalCloseRef} onClick={() => setSelectedProject(null)} aria-label="Close project details" className="-mt-1 -mr-1 shrink-0 rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:bg-zinc-900 dark:hover:text-zinc-100">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  </header>
                  <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} alt={`${project.title} project screenshot`} className="aspect-video w-full object-cover" />
                    ) : (
                      <div className="flex aspect-video items-end p-6 text-2xl font-black tracking-tight text-zinc-400 dark:text-zinc-600 sm:p-8 sm:text-3xl">{project.title}</div>
                    )}
                  </div>

                  <div className="mx-auto mt-8 max-w-3xl space-y-6">
                    <section>
                      <h3 className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-accent">Challenge</h3>
                      <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{project.problem}</p>
                    </section>
                    <section>
                      <h3 className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-accent">Solution</h3>
                      <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{project.impact}</p>
                    </section>

                    {project.keyCapabilities && project.keyCapabilities.length > 0 && (
                      <section>
                        <h3 className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-accent">Key Capabilities</h3>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                          {project.keyCapabilities.map((capability, index) => <React.Fragment key={capability}>{index > 0 && <span className="text-zinc-300 dark:text-zinc-700">·</span>}<span>{capability}</span></React.Fragment>)}
                        </div>
                      </section>
                    )}

                    <div className="grid gap-6 border-y border-zinc-200 py-6 dark:border-zinc-800 sm:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)]">
                      <div>
                        <h3 className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-accent">Role</h3>
                        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{project.role}</p>
                      </div>
                      <div>
                        <h3 className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-accent">Technologies</h3>
                        <div className="flex flex-wrap gap-1.5">
                        {project.stack.map(s => (
                          <span key={s} className="rounded-md border border-accent/20 bg-accent/5 px-2.5 py-1 text-[11px] font-bold text-accent">
                            {s}
                          </span>
                        ))}
                        </div>
                      </div>
                    </div>

                    {(project.liveUrl || project.githubUrl) && (
                      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-accent px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:min-w-40">
                            View Live ↗
                          </a>
                        )}
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={`${project.liveUrl ? 'border border-zinc-300 text-zinc-900 hover:border-accent hover:bg-accent/5 dark:border-zinc-700 dark:text-zinc-100' : 'bg-accent text-white hover:bg-accent-hover'} rounded-xl px-5 py-3 text-center text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:min-w-40`}>
                            GitHub ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
      {/* AI Chat Assistant */}
      <AIAssistant />
    </div>
  );
};


export default App;
