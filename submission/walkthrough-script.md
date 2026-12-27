# Round 1 Walkthrough Video Script (3–5 Minutes)

**Target Duration:** ~4 minutes  
**Recommended Setup:** Open the deployed Vercel URL (or local `npm run preview` build) in a clean browser window at 100% zoom. Prepare a second viewport size or DevTools responsive toolbar for the mobile demo.

---

## [0:00 – 0:30] 1. Introduction

**On Screen:** Start on the Homepage (`/`), centered on the hero section.

**Narration:**
> "Hi everyone, welcome to the Round 1 walkthrough of my redesign for **InteractUp**, a 100% free global public speaking, leadership, and real-world execution community serving over 6,000 members across 45+ campuses. The redesign concept is called **INTERACTUP NEXUS**, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Router. The goal was to organize InteractUp's 13+ circles, competitions, partnerships, and live projects into a clear, fast, and interactive experience using verified content from interactup.in."

---

## [0:30 – 1:05] 2. Homepage (`/`)

**On Screen:** Scroll slowly down the homepage, briefly pausing on:
1. Hero + Live Hub glass card (`30-Second Speaker Booth`, `7 Active Competitions`, `University Immersion • Delhi`)
2. Verified scale metrics (`6,000+`, `45+`, `120+`, `15,000+`, `98%`)
3. Three-audience promise cards (Students, Professionals, Startups)
4. Active Competitions spotlight and filterable ecosystem tabs (click 1–2 tabs)
5. University Partnerships carousel (click Next arrow once)
6. 9-link Centralized Application Portal & FAQ accordion (toggle one FAQ)

**Narration:**
> "The homepage immediately highlights InteractUp's mission and routes visitors through the Live Hub card. Below the hero, we surface verified scale metrics and break the value proposition into three audience tracks: students, working professionals, and startup builders. Visitors can preview active competitions, filter specialized ecosystems live, step through the 7 university partnership benefits, access all 9 official registration doorways, and browse FAQs—all while keeping direct links to WhatsApp, Unstop, and LinkedIn one click away."

---

## [1:05 – 1:40] 3. Interactive Ecosystem Map (`/ecosystem`)

**On Screen:** Click **Ecosystem** in the top navigation bar. Click a pillar filter button (e.g., `Execution`), then switch back to `All Pillars`. Click 2–3 different circle nodes (e.g., `Mind Nutrients`, `Start-Up Group`, `Connect Circle`) to show the detail drawer updating.

**Narration:**
> "On the Ecosystem page, visitors can explore how InteractUp's 13+ circles connect through the **Interactive Ecosystem Map**. Clicking any pillar filter narrows the map—such as Soft Skills, Hard Skills, Execution, or Wellness—and selecting a circle opens a live detail panel showing its description, access model, and official link. Below the map is the complete directory for quick scanning."

---

## [1:40 – 2:10] 4. Opportunity Matchmaker (`/opportunities`)

**On Screen:** Click **Opportunities** in the nav bar. Select `Startup Builder / Coder`, then `Debater / Public Speaker`, and toggle format to `National Competitions (Unstop)`. Click **Reset**.

**Narration:**
> "Next is the Opportunities page with the **Opportunity Matchmaker**. Instead of scrolling through every listing, users pick their profile—like Student, Builder, Finance, or Speaker—and choose whether they want Unstop national competitions or live circles. The matches update instantly with direct registration links, and a Reset button restores all options. Underneath are all 7 verified active competitions."

---

## [2:10 – 2:45] 5. Startup Launchpad (`/entrepreneurship`)

**On Screen:** Click **Startups** in the nav bar. Scroll to the **Interactive Startup Launchpad**. Enter a sample idea (e.g., Title: `Campus Pitch Buddy`, Stage: `MVP Testing`, Note: `Peer feedback rooms for student founders`), click **Save Idea**. Check off `Problem validated`. **Refresh the browser page (`F5`)** to prove the idea and checklist persist via `localStorage`.

**Narration:**
> "For founders and builders, the Entrepreneurship page features the **Startup Launchpad**. Users can add a venture idea, choose its stage, capture a one-line focus, and check off validation steps like 'Problem validated' or 'MVP scope defined'. Everything is saved locally in the browser using `localStorage`. Watch what happens when I refresh the page—the venture and its checklist progress stay right there, with zero login friction."

---

## [2:45 – 3:30] 6. Speaking Arena (`/arena`)

**On Screen:** Click **Arena** in the nav bar.
1. Click **Start 30s Challenge** (let the timer count down a few seconds; note optional mic mode or visual timer fallback), then click **New Prompt**.
2. Scroll to **Circle Matchmaker** and click one profile option.
3. Scroll to **Streak Ladder Simulator**, click **Win Match** twice, then **Lose Match (Pause)** to show rank preservation, and click **Copy Post Content**.

**Narration:**
> "The Speaking Arena tackles stage anxiety interactively. In the **30-Second Speaker Booth**, clicking Start gives you a spontaneous prompt, a live 30-second countdown, and an optional Web Audio microphone waveform that automatically falls back to visual timer mode if mic access isn't enabled. Below that is the Circle Matchmaker for quick onboarding, and the **Certificate Streak Ladder Simulator**, demonstrating InteractUp's friendly rule: losing pauses momentum instead of resetting your rank. It even generates a shareable LinkedIn milestone post with one-click copy."

---

## [3:30 – 3:50] 7. Responsive Design & Navigation

**On Screen:** Open browser DevTools responsive mode (or resize the window) to a mobile width (~390px). Show the sticky header switching to the menu button, open the mobile drawer, tap a route (e.g., `Colleges` or `Corporate`), and briefly show the clean stacked cards and **Partner With Us** button.

**Narration:**
> "Across smaller screens, the navigation cleanly collapses into a smooth mobile drawer, and every grid, carousel, interactive tool, and form stacks cleanly for touch usability. The 'Partner With Us' button opens a modal with pre-filled WhatsApp inquiry links for colleges, live projects, and branded competitions."

---

## [3:50 – 4:15] 8. Conclusion

**On Screen:** Return to the Homepage (`/`) or show the project deployed on Vercel with URL bar visible.

**Narration:**
> "To wrap up, this InteractUp redesign is built with strict TypeScript, Vite production bundling, and SPA fallback routing configured for Vercel. It preserves InteractUp's real identity and verified links while giving students, institutions, and partners interactive ways to engage right in the browser. Thank you for watching!"
