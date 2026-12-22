# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Bikramjeet Sarmah's personal portfolio, built with Astro and Tailwind CSS v4. Content lives in `src/config/`.

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

## Architecture

- `src/config/`: one file per content area (personal, about, experience, caseStudies, projects, channel); `index.ts` combines them into `siteConfig`.
- `src/components/`: one component per section, plus the shared `Section.astro` and `Tags.astro`.
- `src/pages/index.astro`: the single page.
- `public/Bikramjeet_Sarmah_Resume.pdf`: the downloadable resume.

## Conventions

- Content changes go in `src/config/`, not in components.
- Fonts are Inter (text) and JetBrains Mono (labels and tags), from Google Fonts.
- `resumes/` holds private resume variants and is ignored by git.
- No linting or testing framework is configured.
