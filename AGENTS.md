# Portfolio project instructions

## Overview

This is a static, section-based personal portfolio built with React, TypeScript, Vite, and Tailwind CSS v4. Personal content belongs in `src/data/portfolio.ts`.

## Conventions

- Use strict TypeScript and named React component exports.
- Prefer semantic HTML, accessible labels, keyboard-friendly controls, and mobile-first layouts.
- Keep components small and avoid unnecessary dependencies, effects, or abstractions.
- Keep styling in Tailwind utilities and `src/index.css` design tokens; support light/dark themes and reduced motion.
- Do not add Astro, Next.js, a backend, a database, or restricted dependencies without an explicit reason.

## Structure and skills

- UI sections are composed in `src/App.tsx`; content is in `src/data/portfolio.ts`.
- Agent guidance is in `.agents/skills/reactjs/SKILL.md`, `.agents/skills/tailwindcss/SKILL.md`, and `.agents/skills/performance/SKILL.md`.

## Validation

Run `npm run check` before reporting success. It runs ESLint, Prettier, TypeScript, and the production build. Use `npm run dev` for local development.

## Definition of done

The app builds, linting and formatting pass with no warnings, TypeScript passes, the portfolio is responsive and accessible, SEO metadata is present, and CI validates every push and pull request.
