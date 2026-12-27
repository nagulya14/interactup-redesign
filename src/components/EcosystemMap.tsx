import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, Compass } from 'lucide-react';
import { ECOSYSTEMS, type Ecosystem } from '../data/interactup';

const PILLAR_COLORS: Record<Ecosystem['category'], { ring: string; dot: string; badge: string }> = {
  'Soft Skills & Stage': {
    ring: 'border-violet-electric/50 bg-violet-electric/15 text-violet-bright',
    dot: 'bg-violet-bright',
    badge: 'text-violet-bright border-violet-electric/30 bg-violet-electric/10',
  },
  'Hard Skills & Careers': {
    ring: 'border-brandBlue-electric/50 bg-brandBlue-electric/15 text-brandBlue-bright',
    dot: 'bg-brandBlue-cyan',
    badge: 'text-brandBlue-cyan border-brandBlue-electric/30 bg-brandBlue-electric/10',
  },
  'Execution & Startups': {
    ring: 'border-brandOrange/50 bg-brandOrange/15 text-brandOrange-bright',
    dot: 'bg-brandOrange-bright',
    badge: 'text-brandOrange-bright border-brandOrange/30 bg-brandOrange/10',
  },
  'Wellness & Global': {
    ring: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300',
    dot: 'bg-emerald-400',
    badge: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  },
};

const GROUPS: Ecosystem['category'][] = [
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

export function EcosystemMap() {
  const [selected, setSelected] = useState<Ecosystem>(ECOSYSTEMS[0]);
  const [activePillar, setActivePillar] = useState<Ecosystem['category'] | 'All'>('All');

  const visibleGroups = activePillar === 'All' ? GROUPS : [activePillar];

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brandBlue-cyan">
            <Compass className="h-3.5 w-3.5" />
            Interactive Ecosystem Map
          </span>
          <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            How InteractUp&apos;s 13+ circles connect
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActivePillar('All')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              activePillar === 'All'
                ? 'border-white/40 bg-white/15 text-white'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
            }`}
          >
            All Pillars
          </button>
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setActivePillar(g)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                activePillar === g
                  ? PILLAR_COLORS[g].ring
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:text-white'
              }`}
            >
              {g.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Constellation Grid */}
        <div className="space-y-4 lg:col-span-8">
          {/* Core Hub Node */}
          <div className="relative overflow-hidden rounded-2xl border border-violet-electric/40 bg-gradient-to-r from-violet-deep/25 via-navy-900 to-brandBlue-deep/25 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 p-1">
                  <Sparkles className="h-5 w-5 text-navy-950" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    InteractUp Core NGO Hub
                  </p>
                  <p className="text-xs text-slate-300">
                    6,000+ Members • 45+ Campuses • Select any node to inspect
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300 sm:inline-flex">
                13 Ecosystems
              </span>
            </div>
          </div>

          {/* Connected Pillar Branches */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleGroups.map((group) => {
              const items = ECOSYSTEMS.filter((e) => e.category === group);
              const style = PILLAR_COLORS[group];
              return (
                <div
                  key={group}
                  className="rounded-2xl border border-white/10 bg-navy-950/65 p-4"
                >
                  <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                    <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                      {group}
                    </h4>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map((node) => {
                      const isSelected = selected.id === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelected(node)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                            isSelected
                              ? `${style.ring} scale-[1.03] shadow-lg`
                              : 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25 hover:bg-white/[0.07]'
                          }`}
                        >
                          {node.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Detail Drawer */}
        <div className="lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-navy-900/80 p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      PILLAR_COLORS[selected.category].badge
                    }`}
                  >
                    {selected.category}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {selected.access}
                  </span>
                </div>
                <h4 className="mt-4 text-2xl font-bold text-white">{selected.name}</h4>
                <p className="mt-1 text-xs font-semibold text-brandOrange-bright">
                  {selected.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {selected.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                {selected.link ? (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-full !text-xs"
                  >
                    Open Official Circle Link
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="block rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-center text-xs text-slate-300">
                    Pan-India Cohort Track — enquire via Partner modal
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
