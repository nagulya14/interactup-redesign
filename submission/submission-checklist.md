# Round 1 Competition Submission Checklist

Use this checklist to track everything completed locally versus the manual actions remaining to publish and submit your entry.

## A. Project Audit, Cleanup & Build (Local)

- [x] Located actual project directory: `C:\Users\HP\Downloads\interactup-redesign\interactup-redesign` (note: `D:\interactup-redesign` does not exist on this drive)
- [x] Audited `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `vercel.json`, `index.html`, and all `src/` files
- [x] Verified all 12 requested routes exist in `src/App.tsx` (`/`, `/ecosystem`, `/opportunities`, `/students`, `/colleges`, `/immersion`, `/corporate`, `/entrepreneurship`, `/global`, `/about`, `/community`, `/arena`) plus preserved aliases (`/initiatives`, `/competitions`)
- [x] Verified all 5 interactive features in source code (Ecosystem Map, Opportunity Matchmaker, Startup Launchpad with `localStorage`, Speaking Arena 30s timer + waveform + Streak Ladder, Responsive nav + drawer)
- [x] Created `.gitignore` (`node_modules/`, `dist/`, `.env`, `.env.*`, `!.env.example`, `*.local`, `.DS_Store`, `*.tsbuildinfo`, `.vercel`)
- [x] Scanned source/config files — no `.env` files, API keys, or secrets detected
- [x] Verified `npm.cmd install` completed cleanly (exit code 0, 0 vulnerabilities)
- [x] Confirmed `npm.cmd run build` (`tsc -b && vite build`, 1965 modules, 7.12s, exit code 0) and `tsc.cmd --noEmit` (exit code 0) passed with zero errors and zero warnings

## B. Documentation (Local)

- [x] Updated `README.md` with overview, objectives, features, tech versions, folder structure, install/dev/build/deploy/GitHub instructions
- [x] Created `submission/project-documentation.md`
- [x] Created `submission/tools-and-ai-disclosure.md`
- [x] Created `submission/walkthrough-script.md`
- [x] Created `submission/submission-checklist.md`
- [x] Created `submission/final-audit-report.md`

## C. Git & GitHub (Requires Manual Action)

- [x] Initialized local Git repo on `main` (`git init -b main`)
- [x] Verified Git `user.name` (`Praveen`) and `user.email` are configured
- [x] Verified `git status` excludes `node_modules/`, `dist/`, and `tsconfig.tsbuildinfo`
- [ ] Stage and commit files locally (`git add .` then `git commit -m "..."`)
- [ ] Create the GitHub repository in your GitHub account (confirm public/private per competition rules)
- [ ] Connect remote (`git remote add origin <YOUR_REPO_URL>`) and push (`git push -u origin main`)

## D. Vercel Deployment (Requires Manual Action)

- [x] Verified `vercel.json` SPA rewrite (`/(.*)` → `/index.html`) and Vite output directory (`dist`)
- [ ] Log in to Vercel and import your GitHub repository
- [ ] Verify build settings: Framework `Vite`, Install `npm install`, Build `npm run build`, Output `dist`
- [ ] Trigger deployment and confirm a green production build
- [ ] Save the live production URL (e.g., `https://<project>.vercel.app`)

## E. Live Browser Smoke Test (Requires Manual Action)

- [ ] Open the live Vercel URL and test direct navigation + browser refresh (`F5`) on:
  - `/`, `/ecosystem`, `/opportunities`, `/students`, `/colleges`, `/immersion`, `/corporate`, `/entrepreneurship`, `/global`, `/about`, `/community`, `/arena`
- [ ] Test **Ecosystem Map** pillar filters and node detail drawer
- [ ] Test **Opportunity Matchmaker** profile/format filters and Reset
- [ ] Test **Startup Launchpad**: add idea, toggle checklist, refresh page to confirm `localStorage` persistence, then delete idea
- [ ] Test **Speaking Arena**: start 30s timer, pause/new prompt, test microphone permission (or visual fallback), Circle Matchmaker, Streak Ladder win/pause, LinkedIn post copy
- [ ] Test **Responsive mobile drawer** at ~390px viewport width and `Partner With Us` modal
- [ ] Check browser DevTools console for runtime errors or broken external images (`interactup.in` logo/portraits)

## F. Walkthrough Video & Final Submission (Requires Manual Action)

- [ ] Record a real 3–5 minute screen walkthrough following `submission/walkthrough-script.md`
- [ ] Upload/host the walkthrough video according to competition rules (e.g., Unlisted YouTube / Google Drive link with viewer permissions)
- [ ] Gather exact submission items:
  - [ ] Live Vercel URL
  - [ ] GitHub Repository URL
  - [ ] Walkthrough Video URL
  - [ ] Documentation / AI Disclosure files (`submission/` or README links)
- [ ] Complete and submit the official Round 1 competition form before the deadline
