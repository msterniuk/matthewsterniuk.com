# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # install dependencies
npm run dev          # Vite dev server
npm run build        # production build to dist/ (dist/ is tracked in git; rebuild and commit it when content changes)
npm run preview      # serve the built dist/ locally
```

- There is no lint, test, or typecheck script and no test runner installed. Don't assume `npm test` or `npm run lint` exist; add tooling only if asked.

## Architecture

A single-page React + Vite site, styled with Tailwind v3 and a small hand-written stylesheet. There is no router and no backend.

- `src/App.jsx` is the entire page. Each section (`bio`, `experience`, `education`, `reading`, `writing`, `contact`) is a `<section>` with an anchor id, and the Navbar links point at those ids. Content is plain arrays and objects at the top of the file, so content edits happen there.
- `src/components/Navbar.jsx` renders the in-page section links and the light/dark toggle. It is not sticky.
- `src/components/ThemeContext.jsx` sets `data-theme="light|dark"` on `<html>`, persists the choice in `localStorage` under `theme`, and falls back to the OS `prefers-color-scheme`. `main.jsx` wraps the app in it.
- `src/index.css` defines the colors as CSS variables on `:root` and `[data-theme="dark"]`. Use `--color-bg`, `--color-text`, `--color-muted`, and `--color-border` in new styles so both themes work. The `.column` class sets the single reading width and is shared by the header and `<main>`.
- The contact section uses a `mailto:` link, not a form. The resume is `public/resume.pdf`, served at `/resume.pdf`.
