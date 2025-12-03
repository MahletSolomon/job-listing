# Job Listing

A statically seeded job board built with the Next.js App Router. The UI highlights curated volunteer and early-career opportunities, showcases rich job details, and uses type-safe data models so the list and the detail pages stay in sync.

## Tech Stack
- Next.js 16 (App Router, Server Components, automatic routing)
- React 19 with the React Compiler preset
- TypeScript for strict typing of job data (`src/types/type.ts`)
- Tailwind CSS v4 via the new `@tailwindcss/postcss` pipeline
- Next/Image for optimized SVG/PNG company avatars

## Features
- Responsive catalog page (`src/app/page.tsx`) showing every role with tags, description preview, and hover states.
- Dynamic detail route (`src/app/jobs/[slug]/page.tsx`) that derives slugs from job titles and renders the full brief through the `JobDetail` component.
- Centralized, strongly typed dataset (`src/data/jobs.ts`) that augments each posting with display tags and image metadata at build time.
- Reusable UI primitives (`src/components/jobCard.tsx`, `src/components/jobDetail.tsx`, `src/components/Icons.tsx`) that keep layout logic separate from data.
- Zero-config styling through Tailwind CSS v4, keeping styles colocated in JSX and `src/app/globals.css`.

## Screenshots

![Opportunities page preview](src/public/images/Screenshot%20(958).png)

![Description page preview](src/public/images/Screenshot%20(957).png)


## Getting Started
### Prerequisites
- Node.js 20+ (aligns with Next.js 16 requirements)
- npm 10+ (comes with modern Node installs)

### Installation
```bash
# install dependencies
npm install

# start the local dev server on http://localhost:3000
npm run dev
```

### Production Build
```bash
npm run build   # generates the optimized Next.js output
npm start       # serves the build locally
```

## Available Scripts
| Command        | Description                                      |
| -------------- | ------------------------------------------------ |
| `npm run dev`  | Starts the development server with hot reload.   |
| `npm run build`| Creates an optimized production build.           |
| `npm start`    | Runs the compiled app with `next start`.         |
| `npm run lint` | Lints the project with the Next.js ESLint config.|

## Project Structure
```
src/
├─ app/
│  ├─ globals.css          # Tailwind layer + design tokens
│  ├─ layout.tsx           # Root layout + fonts
│  ├─ page.tsx             # Opportunities list page
│  └─ jobs/[slug]/page.tsx # Dynamic job detail route
├─ components/
│  ├─ Icons.tsx
│  ├─ jobCard.tsx
│  └─ jobDetail.tsx
├─ data/
│  └─ jobs.ts              # Source-of-truth dataset + image map
└─ types/
	└─ type.ts              # TypeScript interfaces for data safety
```

## Working With Job Data
1. Define the job shape in `src/types/type.ts` if you need new fields.
2. Add or edit entries inside `src/data/jobs.ts`. Each posting automatically:
	- receives display tags based on its title, and
	- is linked to a local image via `IMAGE_MAP`.
3. Slugs are generated with `createSlug(title)` in `src/app/jobs/[slug]/page.tsx`, so keep titles unique to avoid collisions.
4. Images live under `public/images` and are imported directly for Next/Image optimization.

## Ideas for Next Iteration
- Wire the listings to a headless CMS or REST API instead of static JSON.
- Add filtering, search, and sorting controls (location, tags, job type, deadlines).
- Persist applications or favorites per user with local storage or a backend.
- Internationalize copy via Next.js i18n routing.

Feel free to adapt this starter by swapping in your own jobs dataset, re-skinning the Tailwind tokens, or layering in authentication and application workflows.
