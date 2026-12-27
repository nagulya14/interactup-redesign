import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  Briefcase,
  Lightbulb,
  MapPin,
  Rocket,
  Users,
} from 'lucide-react';
import {
  ECOSYSTEMS,
  LIVE_PROJECT_TRACKS,
  PAN_INDIA_HUBS,
  type EcosystemCategory,
} from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { CollaborateModal } from '../components/CollaborateModal';

const TABS: EcosystemCategory[] = [
  'All',
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

export function InitiativesPage() {
  const [selected, setSelected] = useState<EcosystemCategory>('All');
  const [collabOpen, setCollabOpen] = useState(false);

  const visible =
    selected === 'All' ? ECOSYSTEMS : ECOSYSTEMS.filter((e) => e.category === selected);

  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <div>
        <SectionHeading
          eyebrow="13+ Specialized Ecosystems"
          title={
            <>
              Every vertical inside <span className="text-gradient-nexus">InteractUp</span>
            </>
          }
          subtitle="Filter through our complete directory of speaking clubs, career networks, startup launchpads, live project taskforces, and wellness circles."
        />

        <div className="mt-8 flex flex-wrap gap-2.5">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelected(tab)}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selected === tab
                  ? 'border-violet-electric/60 bg-violet-electric/20 text-white shadow-glow-violet'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {tab} {tab === 'All' ? `(${ECOSYSTEMS.length})` : ''}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brandBlue-cyan">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
                    {item.access}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-bold text-white">{item.name}</h2>
                <p className="mt-1 text-xs font-medium text-brandOrange-bright">{item.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300/90">
                  {item.description}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-bright transition hover:text-white"
                  >
                    Open Official Link
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Featured Deep Dives: Startup Launchpad & Mind Nutrients */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="glass-panel flex h-full flex-col rounded-3xl p-7 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brandOrange/35 bg-brandOrange/15 text-brandOrange-bright">
              <Rocket className="h-6 w-6" />
            </div>
            <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-brandOrange-bright">
              Builders Launchpad
            </span>
            <h3 className="mt-2 text-2xl font-bold text-white">Startup Launchpad</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Weekly peer check-ins designed for early-stage builders and founders to validate ideas, find teammates, and pitch with discipline.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {['MVP Testing', 'Co-Founder Matchmaking', 'Venture Pitching'].map((p) => (
                <div
                  key={p}
                  className="rounded-xl border border-white/10 bg-navy-950/60 px-3 py-2.5 text-center text-xs font-semibold text-slate-200"
                >
                  {p}
                </div>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="https://forms.gle/HYiU5XBBmQqhFTzx6"
                target="_blank"
                rel="noreferrer"
                className="btn-orange !py-2.5 !text-xs"
              >
                Submit Pitch Deck
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-panel flex h-full flex-col rounded-3xl p-7 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-electric/35 bg-violet-electric/15 text-violet-bright">
              <Brain className="h-6 w-6" />
            </div>
            <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-violet-bright">
              Peer Intellectual Hub • Invite-Only
            </span>
            <h3 className="mt-2 text-2xl font-bold text-white">Mind Nutrients</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Weekly groups of 6–7 student builders independently study complex topics and teach them to peers in sharp 10-minute breakdowns.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['AI Workflows', 'Policy & Law', 'Healthcare & Tech Systems', 'Strategy', 'Valuation'].map(
                (topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-1.5 rounded-full border border-violet-electric/30 bg-violet-electric/10 px-3 py-1 text-xs font-medium text-violet-bright"
                  >
                    <Lightbulb className="h-3 w-3" />
                    {topic}
                  </span>
                )
              )}
            </div>
            <div className="mt-6">
              <a
                href="https://forms.gle/HPDf9FKAobU9k91t7"
                target="_blank"
                rel="noreferrer"
                className="btn-primary !py-2.5 !text-xs"
              >
                Apply for Invite Allocation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Live Projects */}
      <div>
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Real-World Execution"
            title="Live Project Tracks"
            subtitle="Pan-India field execution hubs covering Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 Hubs."
          />
          <button
            type="button"
            onClick={() => setCollabOpen(true)}
            className="btn-primary shrink-0"
          >
            <Briefcase className="h-4 w-4" />
            Commission a Live Project
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {PAN_INDIA_HUBS.map((hub) => (
            <span
              key={hub}
              className="inline-flex items-center gap-1.5 rounded-full border border-brandBlue-electric/30 bg-brandBlue-electric/10 px-3 py-1 text-xs text-brandBlue-bright"
            >
              <MapPin className="h-3 w-3" />
              {hub}
            </span>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIVE_PROJECT_TRACKS.map((track) => (
            <div key={track.id} className="glass-card glass-card-hover rounded-2xl p-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-brandOrange-bright">
                {track.status}
              </span>
              <h3 className="mt-2 text-lg font-bold text-white">{track.title}</h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Users className="h-3.5 w-3.5" />
                {track.team}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/90">{track.summary}</p>
            </div>
          ))}
        </div>
      </div>

      <CollaborateModal open={collabOpen} onClose={() => setCollabOpen(false)} />
    </div>
  );
}
