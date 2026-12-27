import { ArrowUpRight } from 'lucide-react';
import { ECOSYSTEMS, WORK_PROMISES } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { EcosystemMap } from '../components/EcosystemMap';
import { Reveal } from '../components/Reveal';

export function EcosystemPage() {
  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <div>
        <SectionHeading
          eyebrow="InteractUp Ecosystem"
          title={
            <>
              Explore our <span className="text-gradient-nexus">13+ interconnected circles</span>
            </>
          }
          subtitle="Click any pillar or circle node in the interactive map below to see how InteractUp supports students, working professionals, founders, and global delegates."
        />
        <div className="mt-10">
          <EcosystemMap />
        </div>
      </div>

      {/* 3 Audience Pillars */}
      <section>
        <SectionHeading
          eyebrow="Who It Serves"
          title="Three audiences, one peer-led sanctuary"
        />
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WORK_PROMISES.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.06}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brandOrange-bright">
                  {p.audience}
                </span>
                <h3 className="mt-2 text-xl font-bold text-white">{p.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {p.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Complete Card Directory */}
      <section>
        <SectionHeading
          eyebrow="Full Directory"
          title="All verified ecosystems"
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEMS.map((item) => (
            <article key={item.id} className="glass-card glass-card-hover flex flex-col rounded-2xl p-6">
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-brandBlue-cyan">
                  {item.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] text-slate-300">
                  {item.access}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">{item.name}</h3>
              <p className="mt-1 text-xs font-medium text-brandOrange-bright">{item.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300/90">
                {item.description}
              </p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-bright hover:text-white"
                >
                  Open Circle
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
