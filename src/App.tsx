import { useEffect, useState } from 'react';
import { portfolio } from './data/portfolio';
import './index.css';

export function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] transition-colors">
      <header className="sticky top-0 z-20 border-b border-[var(--color-line)] bg-[var(--color-paper)]/90 backdrop-blur">
        <div className="shell flex h-20 items-center justify-between">
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight"
            onClick={closeMenu}
          >
            {portfolio.name}
            <span className="text-[var(--color-accent)]">.</span>
          </a>
          <button
            className="rounded-full border border-[var(--color-line)] px-3 py-2 text-xs md:hidden"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-4 top-24 flex-col gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-5 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
          >
            {portfolio.navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link" onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <button
              className="theme-toggle"
              onClick={() => setDarkMode((mode) => !mode)}
              aria-label="Toggle color theme"
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </nav>
        </div>
      </header>
      <main id="top">
        <section className="shell grid min-h-[calc(100svh-5rem)] items-center gap-14 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
          <div>
            <p className="eyebrow">{portfolio.hero.eyebrow}</p>
            <h1 className="font-display mt-6 max-w-4xl text-6xl leading-[0.95] font-semibold tracking-[-0.06em] sm:text-8xl lg:text-[8.25rem]">
              {portfolio.hero.title}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
              {portfolio.hero.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a className="button button-primary" href="#projects">
                View my work <span>↗</span>
              </a>
              <a className="button button-secondary" href={`mailto:${portfolio.email}`}>
                Let&apos;s talk
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:justify-self-end">
            <div className="portrait-card aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--color-line)]">
              <div className="portrait-glow" aria-hidden="true" />
              <div className="absolute inset-8 flex items-end rounded-[1.5rem] border border-white/20 bg-gradient-to-b from-transparent via-transparent to-black/50 p-7 text-white">
                <div>
                  <p className="text-xs tracking-[0.25em] text-white/65 uppercase">Based in</p>
                  <p className="font-display mt-2 text-2xl">{portfolio.location}</p>
                </div>
              </div>
            </div>
            <p className="mt-5 text-right font-mono text-xs tracking-[0.2em] text-[var(--color-muted)] uppercase">
              Available for select projects ↘
            </p>
          </div>
        </section>
        <section id="about" className="section shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="eyebrow">01 / About me</p>
          <div>
            <h2 className="section-title">Design-minded developer building for the web.</h2>
            <p className="mt-8 max-w-2xl text-xl leading-9 text-[var(--color-muted)]">
              {portfolio.about}
            </p>
          </div>
        </section>
        <section id="skills" className="section shell border-t border-[var(--color-line)]">
          <p className="eyebrow">02 / What I do</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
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
          <p className="eyebrow">03 / Experience</p>
          <div>
            {portfolio.experience.map((role) => (
              <div key={role.company} className="experience-row">
                <div>
                  <h3 className="font-display text-2xl">{role.role}</h3>
                  <p className="mt-2 text-[var(--color-muted)]">{role.company}</p>
                </div>
                <div className="text-left text-sm text-[var(--color-muted)] sm:text-right">
                  <p>{role.period}</p>
                  <p className="mt-2">{role.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="projects" className="section shell border-t border-[var(--color-line)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="eyebrow">04 / Selected work</p>
            <a
              className="text-sm underline decoration-[var(--color-accent)] underline-offset-4"
              href={portfolio.socials.github}
            >
              More on GitHub ↗
            </a>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {portfolio.projects.map((project, index) => (
              <article key={project.title}>
                <div className={`project-art project-art-${index + 1}`}>
                  <span>{project.number}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl">{project.title}</h3>
                    <p className="mt-2 text-[var(--color-muted)]">{project.description}</p>
                  </div>
                  <a
                    className="circle-link"
                    href={project.url}
                    aria-label={`View ${project.title}`}
                  >
                    ↗
                  </a>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="section shell pb-28">
          <div className="rounded-[2rem] bg-[var(--color-ink)] p-8 text-[var(--color-paper)] sm:p-14 lg:p-20">
            <p className="eyebrow text-[var(--color-accent)]">05 / Contact</p>
            <h2 className="font-display mt-6 max-w-3xl text-5xl leading-none font-semibold tracking-[-0.05em] sm:text-7xl">
              Have a good idea? Let&apos;s make it real.
            </h2>
            <a
              className="font-display mt-10 inline-flex border-b border-[var(--color-accent)] pb-2 text-2xl"
              href={`mailto:${portfolio.email}`}
            >
              {portfolio.email} <span className="ml-4 text-[var(--color-accent)]">↗</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-[var(--color-line)]">
        <div className="shell flex flex-col gap-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {portfolio.name}. Built with care.
          </p>
          <div className="flex gap-5">
            <a href={portfolio.socials.github}>GitHub</a>
            <a href={portfolio.socials.linkedin}>LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
