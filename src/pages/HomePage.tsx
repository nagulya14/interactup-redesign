import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Globe2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Mic,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BRAND,
  CAMPUS_BENEFITS,
  COMPETITIONS,
  ECOSYSTEMS,
  FAQS,
  IMPACT_METRICS,
  LANDMARK_MILESTONES,
  LIVE_PROJECT_TRACKS,
  PAN_INDIA_HUBS,
  REGISTRATION_PORTAL,
  TESTIMONIALS,
  WORK_PROMISES,
  type EcosystemCategory,
} from '../data/interactup';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { CollaborateModal } from '../components/CollaborateModal';

const ECOSYSTEM_TABS: EcosystemCategory[] = [
  'All',
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

const ACCENT_MAP = {
  violet: 'border-violet-electric/30 bg-violet-electric/10 text-violet-bright',
  blue: 'border-brandBlue-electric/30 bg-brandBlue-electric/10 text-brandBlue-bright',
  orange: 'border-brandOrange/30 bg-brandOrange/10 text-brandOrange-bright',
};

export function HomePage() {
  const [activeTab, setActiveTab] = useState<EcosystemCategory>('All');
  const [benefitIdx, setBenefitIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [collabOpen, setCollabOpen] = useState(false);

  const filteredEcosystems =
    activeTab === 'All' ? ECOSYSTEMS : ECOSYSTEMS.filter((item) => item.category === activeTab);

  const currentBenefit = CAMPUS_BENEFITS[benefitIdx];

  return (
    <div className="space-y-24 pb-10 sm:space-y-32">
      {/* HERO */}
      <section className="relative overflow-hidden pt-12 sm:pt-20">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-electric/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-brandBlue-electric/15 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-8 h-60 w-60 rounded-full bg-brandOrange/15 blur-[100px]" />

        <div className="section-container relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-electric/35 bg-violet-electric/10 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-violet-bright"
              >
                <span className="h-2 w-2 rounded-full bg-brandOrange-bright animate-pulse" />
                Global & Pan-India Ecosystem • 6,000+ Members • 45+ Campuses
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]"
              >
                You don&apos;t have to be{' '}
                <span className="text-gradient-brand">great to start</span>, but you have to{' '}
                <span className="text-gradient-nexus">start to be great.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {BRAND.mission}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Link to="/arena" className="btn-primary">
                  <Compass className="h-4 w-4" />
                  Find Your Circle
                </Link>
                <a
                  href={BRAND.whatsappCommunity}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-orange"
                >
                  <MessageCircle className="h-4 w-4" />
                  Join Official WhatsApp
                </a>
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  Follow on LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>

              {/* Audience Quick Pills */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                <Link
                  to="/initiatives"
                  className="glass-card glass-card-hover flex items-center gap-3 rounded-xl px-4 py-3"
                >
                  <Mic className="h-4 w-4 shrink-0 text-violet-bright" />
                  <div>
                    <p className="text-xs font-semibold text-white">For Students</p>
                    <p className="text-[11px] text-slate-400">Free Clubs & Debates</p>
                  </div>
                </Link>
                <Link
                  to="/immersion"
                  className="glass-card glass-card-hover flex items-center gap-3 rounded-xl px-4 py-3"
                >
                  <Building2 className="h-4 w-4 shrink-0 text-brandBlue-bright" />
                  <div>
                    <p className="text-xs font-semibold text-white">For Colleges</p>
                    <p className="text-[11px] text-slate-400">Campus Chapters</p>
                  </div>
                </Link>
                <a
                  href="#live-projects"
                  className="glass-card glass-card-hover flex items-center gap-3 rounded-xl px-4 py-3"
                >
                  <Briefcase className="h-4 w-4 shrink-0 text-brandOrange-bright" />
                  <div>
                    <p className="text-xs font-semibold text-white">Live Projects</p>
                    <p className="text-[11px] text-slate-400">Pan-India Execution</p>
                  </div>
                </a>
              </motion.div>
            </div>

            {/* Right Interactive Nexus Glass Stack */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="relative lg:col-span-5"
            >
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1">
                      <img
                        src={BRAND.logoUrl}
                        alt="InteractUp"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-white">InteractUp Live Hub</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-violet-bright">
                        13+ Active Ecosystems
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    100% Free Core
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <Link
                    to="/arena"
                    className="group flex items-center justify-between rounded-2xl border border-violet-electric/30 bg-violet-electric/10 p-4 transition hover:bg-violet-electric/20"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="rounded-xl bg-violet-electric/25 p-2.5 text-violet-bright">
                        <Mic className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">30-Second Speaker Booth</p>
                        <p className="text-xs text-slate-300">Conquer stage jitter with instant prompts</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-violet-bright transition group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/competitions"
                    className="group flex items-center justify-between rounded-2xl border border-brandOrange/30 bg-brandOrange/10 p-4 transition hover:bg-brandOrange/20"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="rounded-xl bg-brandOrange/25 p-2.5 text-brandOrange-bright">
                        <Flame className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">7 Active Competitions</p>
                        <p className="text-xs text-slate-300">Hackathons, Debates, Valuation & More</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-brandOrange-bright transition group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/immersion"
                    className="group flex items-center justify-between rounded-2xl border border-brandBlue-electric/30 bg-brandBlue-electric/10 p-4 transition hover:bg-brandBlue-electric/20"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="rounded-xl bg-brandBlue-electric/25 p-2.5 text-brandBlue-bright">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">University Immersion • Delhi</p>
                        <p className="text-xs text-slate-300">2–7 day experiential learning cohorts</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-brandBlue-bright transition group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-brandOrange-bright" />
                    {BRAND.impactHeadline}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VERIFIED SCALE METRICS */}
      <section className="section-container">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {IMPACT_METRICS.map((metric, idx) => (
            <Reveal key={metric.label} delay={idx * 0.05}>
              <div className="glass-card glass-card-hover h-full rounded-2xl p-5">
                <p
                  className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${
                    metric.accent === 'orange'
                      ? 'text-brandOrange-bright'
                      : metric.accent === 'blue'
                        ? 'text-brandBlue-cyan'
                        : 'text-violet-bright'
                  }`}
                >
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">{metric.label}</p>
                <p className="mt-1 text-xs text-slate-400">{metric.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WORK PROMISE (3 AUDIENCES) */}
      <section className="section-container">
        <SectionHeading
          eyebrow="Development & Happiness"
          title={
            <>
              Built for <span className="text-gradient-nexus">students, professionals & builders</span>
            </>
          }
          subtitle="Real-world growth across every discipline — Engineering, Medical, Law, Management, Commerce, Arts & Sciences."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WORK_PROMISES.map((promise, idx) => (
            <Reveal key={promise.id} delay={idx * 0.08}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-7">
                <span
                  className={`inline-flex w-fit items-center rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${ACCENT_MAP[promise.accent]}`}
                >
                  {promise.audience}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">{promise.title}</h3>
                <ul className="mt-5 flex-1 space-y-3">
                  {promise.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ACTIVE COMPETITIONS SPOTLIGHT */}
      <section className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Don't Just Watch. Jump In!"
            title="Active Competitions & Showcases"
            subtitle="National hackathons, debates, entrepreneurship challenges, and live mentorship tracks."
          />
          <Link to="/competitions" className="btn-secondary shrink-0">
            View All 7 Competitions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {COMPETITIONS.slice(0, 4).map((comp, idx) => (
            <Reveal key={comp.id} delay={idx * 0.06}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brandOrange/35 bg-brandOrange/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-brandOrange-bright">
                    <Flame className="h-3 w-3" />
                    {comp.badge}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{comp.category}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold leading-snug text-white">{comp.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300/90">
                  {comp.description}
                </p>
                {comp.highlight && (
                  <div className="mt-4 rounded-xl border border-violet-electric/25 bg-violet-electric/10 px-3.5 py-2 text-xs font-medium text-violet-bright">
                    {comp.highlight}
                  </div>
                )}
                <div className="mt-5 pt-2">
                  <a
                    href={comp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary !py-2.5 !text-xs"
                  >
                    {comp.cta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 13+ SPECIALIZED ECOSYSTEMS */}
      <section className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="13+ Specialized Ecosystems"
            title="Find the circle that matches your ambition"
            subtitle="From free speaking rounds and theatre collectives to finance valuation hubs and global summits."
          />
          <Link to="/initiatives" className="btn-secondary shrink-0">
            Explore Full Directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {ECOSYSTEM_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-violet-electric/60 bg-violet-electric/20 text-white shadow-glow-violet'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredEcosystems.slice(0, 6).map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="glass-card glass-card-hover flex flex-col rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-brandBlue-cyan">
                      {item.tagline}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-white">{item.name}</h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium text-slate-300">
                    {item.access}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300/85">
                  {item.description}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-bright transition hover:text-white"
                  >
                    Explore Circle
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* LIVE PROJECTS & PAN-INDIA EXECUTION */}
      <section id="live-projects" className="section-container">
        <div className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Pan-India Execution • 45+ Cities"
              title="Live Projects & Real-World Field Execution"
              subtitle="Trained multidisciplinary student cohorts executing audits, research, and corporate activations across India."
            />
            <button
              type="button"
              onClick={() => setCollabOpen(true)}
              className="btn-orange shrink-0"
            >
              Explore Live Project Collaborations
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {PAN_INDIA_HUBS.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 rounded-full border border-brandBlue-electric/30 bg-brandBlue-electric/10 px-3 py-1 text-xs font-medium text-brandBlue-bright"
              >
                <MapPin className="h-3 w-3" />
                {city}
              </span>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {LIVE_PROJECT_TRACKS.map((track) => (
              <div
                key={track.id}
                className="rounded-2xl border border-white/10 bg-navy-950/60 p-5 transition hover:border-brandBlue-electric/40"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-brandOrange-bright">
                  {track.status}
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">{track.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-400">{track.team}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">{track.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIVERSITY PARTNERSHIPS CAROUSEL */}
      <section className="section-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="College & University Partnerships"
              title="Partner with InteractUp on your campus"
              subtitle="From campus chapters and live projects to the flagship New Delhi University Immersion Program."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setCollabOpen(true)}
                className="btn-primary"
              >
                Open a College Collab
              </button>
              <Link to="/immersion" className="btn-secondary">
                New Delhi Immersion
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-brandBlue-cyan">
                  Benefit {benefitIdx + 1} of {CAMPUS_BENEFITS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous benefit"
                    onClick={() =>
                      setBenefitIdx(
                        (prev) => (prev - 1 + CAMPUS_BENEFITS.length) % CAMPUS_BENEFITS.length
                      )
                    }
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-200 transition hover:border-white/25 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next benefit"
                    onClick={() => setBenefitIdx((prev) => (prev + 1) % CAMPUS_BENEFITS.length)}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-200 transition hover:border-white/25 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBenefit.number}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 min-h-[150px]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl font-bold text-gradient-brand">
                      {currentBenefit.number}
                    </span>
                    <span className="rounded-full border border-violet-electric/30 bg-violet-electric/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-violet-bright">
                      {currentBenefit.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-white">{currentBenefit.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {currentBenefit.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center gap-2">
                {CAMPUS_BENEFITS.map((b, i) => (
                  <button
                    key={b.number}
                    type="button"
                    aria-label={`Go to benefit ${i + 1}`}
                    onClick={() => setBenefitIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === benefitIdx
                        ? 'w-8 bg-gradient-to-r from-violet-electric to-brandOrange'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CENTRALIZED APPLICATION PORTAL */}
      <section id="portal" className="section-container">
        <SectionHeading
          eyebrow="Centralized Application Portal"
          title="9 direct doorways into InteractUp"
          subtitle="Apply to official cohorts, fluency batches, peer networks, and city meetups."
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REGISTRATION_PORTAL.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-card-hover group flex h-full flex-col rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-white group-hover:text-violet-bright transition-colors">
                    {item.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-300/85">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-brandOrange-bright">
                  {item.cta} →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PUBLIC SPEAKING FAQ */}
      <section className="section-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Public Speaking Guide & FAQ"
              title="Questions answered clearly"
              subtitle="Start practicing free right now in our interactive 30-Second Speaker Booth."
            />
            <Link to="/arena" className="btn-orange mt-6">
              <Mic className="h-4 w-4" />
              Open 30s Speaker Booth
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`glass-card rounded-2xl overflow-hidden transition ${
                    isOpen ? 'border-violet-electric/45' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-white">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-violet-bright transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-slate-300">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMPACT STORIES & LANDMARK MILESTONES */}
      <section className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Impact Stories & Milestones"
            title="Real outcomes from the InteractUp community"
            subtitle="Verified milestones and featured voices published on interactup.in/impact."
          />
          <Link to="/about#impact" className="btn-secondary shrink-0">
            View Full Impact Report
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LANDMARK_MILESTONES.map((ms, idx) => (
            <Reveal key={ms.title} delay={idx * 0.06}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brandOrange-bright">
                  Milestone 0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{ms.title}</h3>
                <p className="mt-2.5 flex-1 text-sm text-brandBlue-cyan">{ms.metric}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="glass-card flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-electric/35 bg-violet-electric/15 text-violet-bright">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-xs text-slate-300">{t.role}</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-500">{t.source}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet-electric/35 bg-gradient-to-br from-navy-850 via-navy-900 to-navy-950 p-8 sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-electric/25 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-brandOrange/20 blur-[90px]" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-brandOrange-bright">
                  <Globe2 className="h-4 w-4" />
                  Join 6,000+ Members Pan-India
                </div>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to discover the power of your voice?
                </h2>
                <p className="mt-3 text-base text-slate-300">
                  Step into peer-led speaking circles, national competitions, and real-world live execution — free for students.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={BRAND.whatsappCommunity}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-orange"
                >
                  <Users className="h-4 w-4" />
                  Join Official WhatsApp
                </a>
                <Link to="/community" className="btn-secondary">
                  <Rocket className="h-4 w-4" />
                  Meet Core Committee
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <CollaborateModal open={collabOpen} onClose={() => setCollabOpen(false)} />
    </div>
  );
}
