# Birthday Bliss Creator

A React + TypeScript app for creating personalized birthday cards quickly — choose themes, add photos, edit text, and export beautiful cards.

Quick keywords: React, Vite, TypeScript, Tailwind (if used), React Router, TanStack Query.

## Features
- Create downloadable personalized birthday cards
- Theme and font selection
- Image/photo upload and placement
- Simple routing and client-side state handling
- Toast/tooltip UI feedback

## Prerequisites
- Node.js 16+ (LTS recommended)
- npm, yarn, or pnpm

## Setup
1. Clone the repo and open the app folder:
   - `cd birthday-bliss-creator`
2. Install dependencies:
   - `npm install`
   - or `yarn`
   - or `pnpm install`

## Available scripts
- `npm run dev` — Start dev server (hot reload)
- `npm run build` — Create production build
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run linters (if configured)
- `npm run test` — Run tests (if configured)

Adjust the package manager prefix (yarn/pnpm) as needed.

## Project structure (high level)
- `src/`
  - `main.tsx` — App entry
  - `App.tsx` — Routes and providers
  - `pages/` — Main pages (Index, NotFound, etc.)
  - `components/` — Reusable UI components
  - `assets/` — Images and static assets
- `index.html` — App shell
- `public/` — Static files

## Removing unwanted UI text (example)
If you see an element like "Enable Birthday Music" and want it removed:
- Check `src/App.tsx` for any library/component injecting this (removed in current build if present).
- Search components for this exact string to remove/adjust.
- As a last resort, a short script in `index.html` can hide/remove any DOM elements with that text.

## Contributing
- Fork, open a branch, make changes, submit a pull request.
- Keep changes focused and include tests where appropriate.

## License
Specify your license here (e.g., MIT) or add a LICENSE file.

## Contact / Support
For questions or help, open an issue in the repository describing the problem and environment details.

