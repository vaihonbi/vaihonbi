import { useEffect, useRef, useState } from 'react';
import { portfolios, type Language } from './data/portfolio';
import './index.css';

export function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('portfolio-language') === 'vi' ? 'vi' : 'en';
    } catch {
      // Storage can be unavailable in restricted browsing contexts.
      return 'en';
    }
  });
  const portfolio = portfolios[language];
  const { ui } = portfolio;
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = portfolio.meta.title;
    const metadata = {
      'meta[name="description"]': portfolio.meta.description,
      'meta[property="og:title"]': portfolio.meta.title,
      'meta[property="og:description"]': portfolio.meta.socialDescription,
      'meta[property="og:locale"]': language === 'vi' ? 'vi_VN' : 'en_US',
      'meta[name="twitter:title"]': portfolio.meta.title,
      'meta[name="twitter:description"]': portfolio.meta.socialDescription,
    };
    for (const [selector, content] of Object.entries(metadata)) {
      document.querySelector(selector)?.setAttribute('content', content);
    }
  }, [language, portfolio.meta]);
  const changeLanguage = (next: Language) => {
    setLanguage(next);
    try {
      localStorage.setItem('portfolio-language', next);
    } catch {
      console.warn('Language preference could not be saved in this browser.');
    }
  };
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] transition-colors">
      <a className="skip-link" href="#top">
        {ui.skipContent}
      </a>
      <header
        className="sticky top-0 z-20 border-b border-[var(--color-line)] bg-[var(--color-paper)]/95 backdrop-blur"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
      >
        <div className="shell flex min-h-16 items-center justify-between gap-2 lg:min-h-20 lg:gap-4">
          <a
            href="#top"
            className="font-display inline-flex min-h-11 min-w-0 items-center text-sm font-semibold tracking-tight sm:text-xl"
            onClick={closeMenu}
          >
            {portfolio.name}
            <span className="text-[var(--color-accent)]">.</span>
          </a>
          <nav
            id="site-navigation"
            aria-label={ui.navigation}
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-4 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-3 shadow-xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-4 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            {portfolio.navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link" onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <button
              className="header-control mt-2 inline-flex items-center justify-center self-start sm:hidden"
              onClick={() => setDarkMode((mode) => !mode)}
              aria-label={ui.toggleTheme}
              aria-pressed={darkMode}
            >
              {darkMode ? ui.light : ui.dark}
            </button>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="language-picker">
              <select
                id="language"
                className="header-control language-select"
                aria-label={ui.language}
                value={language}
                onChange={(event) => changeLanguage(event.target.value === 'vi' ? 'vi' : 'en')}
              >
                <option value="en" lang="en">
                  EN
                </option>
                <option value="vi" lang="vi">
                  VI
                </option>
              </select>
              <svg
                className="language-chevron"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="m3 4.5 3 3 3-3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <button
              className="header-control hidden sm:inline-flex sm:items-center sm:justify-center"
              onClick={() => setDarkMode((mode) => !mode)}
              aria-label={ui.toggleTheme}
              aria-pressed={darkMode}
            >
              {darkMode ? ui.light : ui.dark}
            </button>
            <button
              ref={menuButton}
              className="header-control inline-flex items-center justify-center lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="site-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? ui.close : ui.menu}
            </button>
          </div>
        </div>
      </header>
      <p className="sr-only" aria-live="polite">
        {ui.languageStatus}
      </p>
      <main id="top" tabIndex={-1}>
        <section className="shell grid items-center gap-8 py-10 sm:gap-12 sm:py-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:py-28">
          <div>
            <p className="eyebrow">{portfolio.hero.eyebrow}</p>
            <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.75rem,12vw,3.75rem)] leading-[0.98] font-semibold tracking-[-0.055em] sm:mt-6 sm:text-8xl lg:text-[8.25rem]">
              {portfolio.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--color-muted)] sm:mt-8 sm:text-lg sm:leading-8">
              {portfolio.hero.description}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:gap-4">
              <a className="button button-primary" href="#projects">
                {ui.viewWork} <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-secondary"
                href={portfolio.resume}
                aria-label={ui.resumeLanguage}
                download
              >
                {ui.downloadCV} <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6">
              <a
                className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-[var(--color-muted)] underline-offset-4"
                href={portfolio.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub / vaihonbi <span aria-hidden="true">↗</span>
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-[var(--color-muted)] underline-offset-4"
                href={portfolio.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full lg:max-w-sm lg:justify-self-end">
            <div className="portrait-card overflow-hidden rounded-[1.5rem] border border-[var(--color-line)] p-4 lg:aspect-[4/5] lg:rounded-[2rem] lg:p-0">
              <div className="portrait-glow" aria-hidden="true" />
              <div className="relative flex flex-col justify-between gap-6 rounded-xl border border-white/20 bg-black/35 p-5 text-white sm:flex-row sm:items-end lg:absolute lg:inset-8 lg:flex-col lg:items-stretch lg:rounded-[1.5rem] lg:p-7">
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] uppercase">{ui.role}</p>
                  <p
                    className="font-display mt-6 hidden text-7xl tracking-tight lg:block"
                    aria-hidden="true"
                  >
                    {portfolio.initials}
                  </p>
                  <p className="mt-2 text-sm text-white/90 lg:mt-4">Node.js / NestJS / AWS</p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.25em] text-white/65 uppercase">{ui.basedIn}</p>
                  <p className="font-display mt-2 text-lg lg:text-2xl">{portfolio.location}</p>
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono text-[0.65rem] leading-5 tracking-[0.15em] text-[var(--color-muted)] uppercase lg:mt-5 lg:text-right lg:text-xs">
              {portfolio.hero.caption}
            </p>
          </div>
        </section>
        <section id="about" className="section shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="eyebrow">{portfolio.sections.about}</p>
          <div>
            <h2 className="section-title">{portfolio.aboutTitle}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-muted)] sm:mt-8 sm:text-xl sm:leading-9">
              {portfolio.about}
            </p>
          </div>
        </section>
        <section id="skills" className="section shell border-t border-[var(--color-line)]">
          <p className="eyebrow">{portfolio.sections.skills}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-12 md:grid-cols-3 md:gap-5">
            {portfolio.skills.map((skill, index) => (
              <article key={skill.title} className="card">
                <span className="font-mono text-sm text-[var(--color-accent)]">0{index + 1}</span>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="section shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="eyebrow">{portfolio.sections.experience}</p>
          <div>
            {portfolio.experience.map((role) => (
              <article key={role.company} className="border-t border-[var(--color-line)] py-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div>
                    <h3 className="font-display text-2xl">{role.role}</h3>
                    <p className="mt-2 text-[var(--color-muted)]">{role.company}</p>
                  </div>
                  <div className="shrink-0 text-left text-sm text-[var(--color-muted)] sm:text-right">
                    <p>{role.period}</p>
                    <p className="mt-2">{role.location}</p>
                  </div>
                </div>
                <p className="mt-5 leading-7 text-[var(--color-muted)]">{role.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="projects" className="section shell border-t border-[var(--color-line)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="eyebrow">{portfolio.sections.projects}</p>
            <a
              className="inline-flex min-h-11 items-center text-sm underline decoration-[var(--color-accent)] underline-offset-4"
              href={portfolio.resume}
              aria-label={ui.resumeLanguage}
              download
            >
              {ui.downloadFullCV} ↓
            </a>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
            {portfolio.projectsIntro}
          </p>
          <div className="mt-8 grid gap-x-8 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-12">
            {portfolio.projects.map((project, index) => (
              <article key={project.title}>
                <div className={`project-art project-art-${(index % 2) + 1}`}>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 p-2 sm:gap-10 sm:p-4">
                    <div className="flex items-start justify-between gap-4">
                      <span>{project.company}</span>
                      <span>{project.number}</span>
                    </div>
                    <p className="font-display max-w-sm text-[clamp(1.5rem,7vw,2rem)] leading-tight sm:text-4xl">
                      {project.title}
                    </p>
                    <p>{project.period}</p>
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{project.title}</h3>
                    <p className="mt-2 text-xs tracking-wider text-[var(--color-muted)] uppercase">
                      {project.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 leading-7 text-[var(--color-muted)]">{project.description}</p>
                {project.highlights.length > 0 && (
                  <details className="project-details mt-3">
                    <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-sm font-medium">
                      {ui.contribution}{' '}
                      <span className="details-indicator" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <ul className="list-disc space-y-3 pt-2 pb-3 pl-5 text-sm leading-7 text-[var(--color-muted)]">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </details>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.url && (
                  <a
                    className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm underline decoration-[var(--color-muted)] underline-offset-4"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${ui.projectWebsite}: ${project.title} (${ui.opensNewTab})`}
                  >
                    {ui.projectWebsite} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
        <section
          id="education"
          className="section shell grid gap-10 border-t border-[var(--color-line)] lg:grid-cols-[0.7fr_1.3fr]"
        >
          <p className="eyebrow">{portfolio.sections.education}</p>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">{portfolio.education.school}</h2>
            <p className="mt-4 text-xl text-[var(--color-muted)]">{portfolio.education.subject}</p>
            <p className="mt-3 font-mono text-sm text-[var(--color-muted)]">
              {portfolio.education.period}
            </p>
          </div>
        </section>
        <section id="contact" className="section shell pb-28">
          <div className="contact-panel rounded-[1.5rem] bg-[var(--color-ink)] p-6 text-[var(--color-paper)] sm:rounded-[2rem] sm:p-14 lg:p-20">
            <p className="eyebrow">{portfolio.sections.contact}</p>
            <h2 className="font-display mt-6 max-w-3xl text-[clamp(2rem,9vw,3rem)] leading-none font-semibold tracking-[-0.05em] sm:text-7xl">
              {ui.contactTitle}
            </h2>
            <a
              className="font-display mt-7 inline-flex min-h-11 max-w-full items-center border-b border-current pb-2 text-lg sm:mt-10 sm:text-2xl"
              href={`mailto:${portfolio.email}`}
            >
              <span className="break-all">{portfolio.email}</span>{' '}
              <span className="ml-3" aria-hidden="true">
                ↗
              </span>
            </a>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a className="inline-flex min-h-11 items-center" href={portfolio.phoneHref}>
                {portfolio.phone}
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2"
                href={portfolio.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2"
                href={portfolio.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <span className="basis-full sm:basis-auto">{portfolio.location}</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[var(--color-line)]">
        <div className="shell flex flex-col gap-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {portfolio.name}. {ui.footer}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <a href={portfolio.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={portfolio.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${portfolio.email}`}>Email</a>
            <a href={portfolio.phoneHref}>{ui.phone}</a>
            <a href={portfolio.resume} aria-label={ui.resumeLanguage} download>
              {ui.downloadCV}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
