# InteractUp — Redesigned Digital Experience (`INTERACTUP NEXUS`)

Complete redesign and reimplementation of the real **[InteractUp NGO](https://www.interactup.in/)** website — built with **React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router DOM, and Lucide React**.

> **Note:** `INTERACTUP NEXUS` is strictly the redesign concept name. The site represents the real **InteractUp** national youth NGO using verified identity, mission, metrics, initiatives, competitions, leadership roster, and official links from `https://www.interactup.in/`.

## Project Overview

InteractUp is a 100% free global public speaking, leadership, and real-world execution community serving students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and startup founders. This redesign organizes InteractUp's 13+ circles, 7 active competitions, live industry projects, university immersion offerings, and interactive practice tools into a cohesive, modern single-page web application (SPA).

## Project Objectives

- **Clear multi-audience navigation**: Provide dedicated pathways for students, colleges/universities, corporate partners, working professionals, founders, and global delegates.
- **Interactive engagement tools**: Move beyond static informational pages by offering hands-on browser tools (Ecosystem Map, Opportunity Matchmaker, Startup Launchpad, and 30-Second Speaker Booth).
- **Responsive modern interface**: Deliver a consistent, accessible dark glassmorphic UI with reduced-motion support across desktop, tablet, and mobile viewports.
- **Verified content integrity**: Preserve real InteractUp identity, metrics, leadership details, and official external links (Unstop, Google Forms, WhatsApp, LinkedIn, Instagram) without inventing capabilities or statistics.
- **Deployment readiness**: Ensure clean TypeScript compilation, Vite production bundling into `dist/`, and SPA fallback routing for direct URL loads and refreshes on Vercel.

## Features

### Routes & Pages

| Route | Page | Summary |
| :--- | :--- | :--- |
| `/` | Home | Hero, Live Hub card, verified scale metrics, 3-audience promise grid, active competition spotlight, filterable ecosystem preview, live projects section, 7-benefit university partnership carousel, 9-link registration portal, FAQ accordion, impact stories, and milestones |
| `/ecosystem` | Ecosystem | All 13 verified circles, 3-audience overview, and the **Interactive Ecosystem Map** |
| `/opportunities` | Opportunities | All 7 verified active competitions, hackathons, debates, and workshops, centralized 9-link portal, and the **Opportunity Matchmaker** |
| `/students` | Students | Core student promise and curated circles (Core Student Community, Fluency Sessions, Mind Nutrients, Theatre Group, Connect Circle, LinkedIn Branding) |
| `/colleges` | Colleges | University partnerships, 7 core institutional benefits, and the **New Delhi University Immersion Program** with a WhatsApp-connected proposal form |
| `/immersion` | Immersion | Dedicated route rendering the New Delhi University Immersion Program page (shared with `/colleges`) |
| `/corporate` | Corporate Partners | Pan-India live project tracks (Mystery Audit, Fixed Asset Audit, Stock Audit, Market & Youth Research, Campus Activation, Corporate Collaborations) and regional hubs |
| `/entrepreneurship` | Entrepreneurship | Start-Up Group, Blueprint Syndicate, *Be a Co-Founder* spotlight, and interactive **Startup Launchpad (`localStorage`)** |
| `/global` | Global Community | InteractUp International, Pan-India city chapters, Connect Circle network, and official channels |
| `/about` | About | 16-member National Core Committee (Tenure 2026–2027), 7 Executive Privileges, Impact & Brand report, Goodwill pillars, landmark milestones, testimonials, and announcements |
| `/community` | Community | Dedicated route rendering the About & Community page (shared with `/about`) |
| `/arena` | Speaking Arena | **30-Second Speaker Booth** (prompt generator, countdown timer, optional Web Audio mic waveform), Circle Matchmaker, and Certificate Streak Ladder simulator with LinkedIn post copy builder |
| `/initiatives` | Initiatives (alias) | Preserved alias route with filterable ecosystem directory, Startup Launchpad/Mind Nutrients deep dives, and live project tracks |
| `/competitions` | Competitions (alias) | Preserved alias route with category-filtered view of all 7 competitions |

### Key Interactive Features

1. **Interactive Ecosystem Map** (`src/components/EcosystemMap.tsx`): Filter circles by pillar (`Soft Skills & Stage`, `Hard Skills & Careers`, `Execution & Startups`, `Wellness & Global`) and select any node to inspect access details, descriptions, and official links.
2. **Opportunity Matchmaker** (`src/components/OpportunityMatchmaker.tsx`): Match visitors to active competitions, hackathons, debates, and workshops based on profile and format, with one-click reset and direct registration links.
3. **Startup Launchpad with `localStorage`** (`src/components/StartupLaunchpad.tsx`): Add, track, and remove venture ideas with stage tags and a 3-step validation checklist, persisted client-side under key `interactup_startup_launchpad_v1`.
4. **Speaking Arena & 30-Second Timer** (`src/pages/ArenaPage.tsx`): Includes spontaneous prompts, a 30-second countdown timer with pause/reset/new-prompt controls, optional live microphone waveform via Web Audio API (with animated visual fallback), Circle Matchmaker, and Certificate Streak Ladder simulator (Bronze 2 → Gold 1 Max) with LinkedIn post clipboard copy.
5. **Responsive Desktop & Mobile Navigation** (`src/components/Layout.tsx`): Sticky header with active route indicator (`framer-motion` `layoutId`), collapsible mobile navigation drawer, and the `CollaborateModal` for WhatsApp-pre-filled partnership inquiries.

## Technologies Used

Exact versions from `package.json`:

- **React** (`^18.3.1`) & **React DOM** (`^18.3.1`) — UI library
- **TypeScript** (`^5.7.2`) — static typing (`strict: true`)
- **Vite** (`^6.0.5`) & **`@vitejs/plugin-react`** (`^4.3.4`) — dev server and production bundler
- **Tailwind CSS** (`^3.4.17`), **PostCSS** (`^8.4.49`), **Autoprefixer** (`^10.4.20`) — utility-first styling and custom glassmorphic theme
- **Framer Motion** (`^11.15.0`) — animations, transitions, and `reducedMotion="user"` support
- **React Router DOM** (`^7.1.1`) — client-side routing via `BrowserRouter`
- **Lucide React** (`^0.468.0`) — SVG icon set

## Project Folder Structure

```text
interactup-redesign/
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
├── vite.config.ts
├── .gitignore
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── components/
│   │   ├── CollaborateModal.tsx
│   │   ├── EcosystemMap.tsx
│   │   ├── Layout.tsx
│   │   ├── OpportunityMatchmaker.tsx
│   │   ├── Reveal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── StartupLaunchpad.tsx
│   ├── data/
│   │   └── interactup.ts
│   └── pages/
│       ├── ArenaPage.tsx
│       ├── CommunityPage.tsx
│       ├── CompetitionsPage.tsx
│       ├── CorporatePage.tsx
│       ├── EcosystemPage.tsx
│       ├── EntrepreneurshipPage.tsx
│       ├── GlobalPage.tsx
│       ├── HomePage.tsx
│       ├── ImmersionPage.tsx
│       ├── InitiativesPage.tsx
│       ├── OpportunitiesPage.tsx
│       └── StudentsPage.tsx
└── submission/
    ├── final-audit-report.md
    ├── project-documentation.md
    ├── submission-checklist.md
    ├── tools-and-ai-disclosure.md
    └── walkthrough-script.md
```

## Installation Instructions

1. Clone or open the project folder.
2. Install dependencies:

```bash
npm install
```

> **Windows PowerShell note:** If PowerShell execution policy blocks `npm.ps1` (`PSSecurityException`), run `npm.cmd install` instead.

## Local Development Instructions

Start the Vite development server:

```bash
npm run dev
```

Per `vite.config.ts`, the dev server runs on port **`5173`** with `host: true` (e.g., `http://localhost:5173`).

## Production Build Instructions

Build the TypeScript project and Vite production bundle:

```bash
npm run build
```

This runs `tsc -b && vite build` and outputs static production assets to `dist/`.

To preview the production build locally:

```bash
npm run preview
```

## Deployment Instructions (Vercel)

This project includes [`vercel.json`](./vercel.json) with SPA fallback rewrites so all React Router paths work on direct navigation and page refresh:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Recommended Vercel project settings:

- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Steps:

1. Push the repository to GitHub (see below).
2. Sign in to **Vercel** and click **Add New → Project**.
3. Import the GitHub repository.
4. Confirm the Vite preset settings above.
5. Click **Deploy**.
6. After deployment, manually open and refresh deep routes (e.g., `/ecosystem`, `/opportunities`, `/arena`, `/entrepreneurship`) to confirm SPA fallback routing works live.

## GitHub Repository Instructions

Ensure `.gitignore` excludes `node_modules/`, `dist/`, `.env*`, `*.local`, `.DS_Store`, `*.tsbuildinfo`, and `.vercel`.

```bash
git init -b main
git add .
git commit -m "Initial commit: InteractUp redesign ready for Round 1 submission"
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

Replace `<YOUR_GITHUB_REPOSITORY_URL>` with your actual GitHub repository URL after creating the repository in GitHub.
