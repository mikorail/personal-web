# CLAUDE.md — AI Assistant Guide for personal-web

## Project Overview

**Personal website for Pratita Sujatmika** — a software engineer portfolio built as a lightweight, fast, statically exported Next.js site. The core UX concept is a **Tinder-style swipe interface** where visitors swipe through role cards (Fullstack Developer, Backend Engineer, Software Engineer, Data Platform Engineer) and "match" to send an email.

## Tech Stack

| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Framework | **Next.js** (App Router) | 16.x | Static export (`output: 'export'`) |
| Language | **TypeScript** | 5.x | Strict mode enabled |
| Styling | **Tailwind CSS** | 4.x | v4 uses CSS-based config via `@import "tailwindcss"` |
| Animations | **Framer Motion** | 12.x | Swipe gestures, card transitions |
| Utilities | **clsx** + **tailwind-merge** | latest | Combined via `cn()` helper |
| Linting | **ESLint** | 9.x | Flat config with `eslint-config-next` |
| Package manager | **npm** | — | Lockfile committed |

## Project Concept — "Swipe to Match"

The site presents visitors with **swipeable role cards** (like Tinder). Each card represents a role or skill profile:

### Roles / Cards
- Fullstack Developer
- Backend Engineer
- Software Engineer
- Data Platform Engineer

### Tech Skills Highlighted
- **Languages**: Go, Node.js, TypeScript
- **Databases**: PostgreSQL, Oracle, MySQL, MongoDB
- **Caching/Messaging**: Redis, RabbitMQ, Kafka

### User Flow
1. Visitor lands on the site and sees a stack of role/skill cards
2. Swipe right (or tap heart button) = "Match" — triggers a match modal with mailto link
3. Swipe left (or tap X button) = Skip to next card
4. On match → "It's a Match!" modal with pre-filled email link to contact Pratita
5. After all cards → summary screen showing all matches with bulk contact option
6. "Start Over" button to reset and swipe again

## Directory Structure

```
personal-web/
├── CLAUDE.md                  # This file — AI assistant guide
├── README.md                  # Project readme
├── public/images/             # Static assets (images, favicon, fonts)
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (metadata, global CSS)
│   │   ├── page.tsx           # Home page — orchestrates swipe UI
│   │   └── globals.css        # Tailwind v4 directives + @theme + custom animations
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Badge.tsx      # Skill badge with category-based colors
│   │   │   └── Button.tsx     # Reusable button (primary/secondary/ghost variants)
│   │   ├── CardStack.tsx      # Card deck — renders top 2 visible cards with AnimatePresence
│   │   ├── FinishedScreen.tsx  # End screen — shows matches summary + contact CTA
│   │   ├── Header.tsx         # Site header with name + GitHub/LinkedIn links
│   │   ├── MatchModal.tsx     # "It's a Match!" overlay with mailto action
│   │   ├── SwipeActions.tsx   # Skip (X) and Match (heart) button controls
│   │   └── SwipeCard.tsx      # Draggable card with gesture detection + overlays
│   ├── data/
│   │   └── roles.ts           # Role definitions + profileInfo (name, email, socials)
│   ├── hooks/
│   │   └── useSwipe.ts        # Core swipe state: index, matches, skips, reset
│   ├── lib/
│   │   └── utils.ts           # cn() — clsx + tailwind-merge
│   └── types/
│       └── index.ts           # Skill, Role, SwipeDirection, ContactFormData
├── next.config.ts             # Static export config
├── tsconfig.json              # TypeScript strict config with @/* path alias
├── postcss.config.mjs         # PostCSS with @tailwindcss/postcss
├── eslint.config.mjs          # ESLint flat config (eslint-config-next)
├── .gitignore
└── package.json
```

## Key Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build static export to /out
npm run start        # Serve the built site locally
npm run lint         # Run ESLint via next lint
```

## Architecture Notes

### Swipe Mechanics
- `useSwipe` hook manages all state: current card index, matched roles, skipped roles
- `CardStack` renders only the top 2 cards (current + next underneath for peek effect)
- `SwipeCard` uses Framer Motion's `useMotionValue` and `useTransform` for:
  - Horizontal drag → card rotation (±15deg)
  - Drag distance → "MATCH!" / "SKIP" overlay opacity
- Swipe threshold: 100px horizontal offset triggers the action
- Cards can also be controlled via the `SwipeActions` buttons (accessibility)

### Contact Flow
- All contact actions use `mailto:` links with pre-filled subject and body
- No backend, no form submission, no API calls
- `profileInfo` in `src/data/roles.ts` contains email and social links

### Tailwind v4 Configuration
- Tailwind v4 uses CSS-based config, NOT `tailwind.config.ts`
- Custom theme tokens are defined in `src/app/globals.css` via `@theme { ... }`
- Custom colors: `background`, `foreground`, `card`, `muted`, `accent`, `match-green`, `skip-red`
- PostCSS plugin: `@tailwindcss/postcss` (not the old `tailwindcss` plugin)

## Coding Conventions

### General
- **TypeScript strict mode** — no `any` types unless absolutely necessary
- **Functional components only** — no class components
- **Named exports** — prefer named exports over default exports (except page/layout files required by Next.js)
- **"use client"** directive on all interactive components (this is a fully client-side app)
- **Keep files small** — one component per file, max ~150 lines

### File Naming
- Components: `PascalCase.tsx` (e.g., `SwipeCard.tsx`)
- Hooks: `camelCase.ts` prefixed with `use` (e.g., `useSwipe.ts`)
- Utilities/data: `camelCase.ts` (e.g., `roles.ts`, `utils.ts`)
- Types: `camelCase.ts` in `src/types/`

### Component Pattern
```tsx
interface SwipeCardProps {
  role: Role;
  onSwipe: (direction: SwipeDirection) => void;
}

export function SwipeCard({ role, onSwipe }: SwipeCardProps) {
  return (/* ... */);
}
```

### Styling
- **Tailwind utility classes** for all styling — no CSS modules, no styled-components
- **Mobile-first** responsive design (`sm:`, `md:`, `lg:` breakpoints)
- **`cn()` utility** for conditional/merged classes
- **Framer Motion `style` prop** for animation-driven styles only
- Class order: layout → sizing → spacing → typography → colors → effects

### Animations (Framer Motion)
- `motion` components for all animated elements
- `useMotionValue` + `useTransform` for performant drag-based animations
- `AnimatePresence` for enter/exit transitions on card stack
- Spring physics for natural-feeling card movements

### Data
- All role/skill/profile data lives in `src/data/roles.ts`
- No external CMS or API calls — everything is build-time static
- To add a new role card, add an entry to the `roles` array

## Static Export

The site is statically exported. Key constraints:
- `output: 'export'` in `next.config.ts`
- `images.unoptimized: true` (required for static export)
- No API routes, no server components with data fetching
- No `next/headers`, no `cookies()`, no server actions
- Output directory: `/out` (plain HTML/CSS/JS)

## Deployment

- **No server required** — deploy `/out` to any static host
- Compatible with: GitHub Pages, Vercel (static), Netlify, Cloudflare Pages
- No environment variables needed
- No database or backend services

## AI Assistant Guidelines

1. **Keep it lightweight** — personal portfolio, not an enterprise app. Avoid over-engineering.
2. **Static-first** — never add server-side features. Everything must work as a static export.
3. **Mobile-first** — swipe UX is primarily a touch interaction. Design for mobile first, then adapt for desktop.
4. **Accessibility** — swipe cards must be keyboard navigable (buttons provided as alternative to gestures).
5. **No unnecessary dependencies** — evaluate if a library is truly needed before adding it.
6. **Verify builds** — always run `npm run build` after changes to confirm static export works.
7. **Respect the concept** — the Tinder-swipe metaphor is central. Design decisions should reinforce this UX.
8. **Tailwind v4** — remember this uses CSS-based config (`@theme`), not the old JS config file.
