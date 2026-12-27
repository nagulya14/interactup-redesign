import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Flame, Trophy } from 'lucide-react';
import { COMPETITIONS, type Competition } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';

const CATEGORIES: Array<'All' | Competition['category']> = [
  'All',
  'Competition',
  'Hackathon',
  'Debate',
  'Finance',
  'Workshop',
];

export function CompetitionsPage() {
  const [cat, setCat] = useState<'All' | Competition['category']>('All');

  const items = cat === 'All' ? COMPETITIONS : COMPETITIONS.filter((c) => c.category === cat);

  return (
    <div className="section-container py-14 sm:py-20">
      <SectionHeading
        eyebrow="Don't Just Watch. Jump In!"
        title={
          <>
            Competitions, Hackathons & <span className="text-gradient-brand">Showcases</span>
          </>
        }
        subtitle="All 7 verified active competitions, challenges, and live workshops hosted by InteractUp."
      />

      <div className="mt-8 flex flex-wrap gap-2.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              cat === c
                ? 'border-brandOrange/60 bg-brandOrange/20 text-white shadow-glow-orange'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {items.map((comp) => (
            <motion.article
              layout
              key={comp.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brandOrange/35 bg-brandOrange/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-brandOrange-bright">
                  <Flame className="h-3 w-3" />
                  {comp.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-300">
                  <Trophy className="h-3 w-3 text-violet-bright" />
                  {comp.category}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                {comp.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300/90">
                {comp.description}
              </p>

              {comp.highlight && (
                <div className="mt-4 rounded-xl border border-violet-electric/30 bg-violet-electric/10 px-4 py-2.5 text-xs font-semibold text-violet-bright">
                  {comp.highlight}
                </div>
              )}

              <div className="mt-6">
                <a
                  href={comp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  {comp.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
