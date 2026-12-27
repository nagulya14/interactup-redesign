import { ArrowUpRight, Flame, Trophy } from 'lucide-react';
import { COMPETITIONS, REGISTRATION_PORTAL } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { OpportunityMatchmaker } from '../components/OpportunityMatchmaker';

export function OpportunitiesPage() {
  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <div>
        <SectionHeading
          eyebrow="Opportunities & Competitions"
          title={
            <>
              Find your next <span className="text-gradient-brand">stage, challenge or role</span>
            </>
          }
          subtitle="Use the interactive Opportunity Matchmaker to filter InteractUp's live national competitions, hackathons, debates, and workshops."
        />
        <div className="mt-10">
          <OpportunityMatchmaker />
        </div>
      </div>

      {/* All 7 Competitions */}
      <section>
        <SectionHeading
          eyebrow="Verified Listings"
          title="All 7 active competitions & showcases"
        />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPETITIONS.map((comp) => (
            <article key={comp.id} className="glass-card glass-card-hover flex flex-col rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brandOrange/35 bg-brandOrange/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-brandOrange-bright">
                  <Flame className="h-3 w-3" />
                  {comp.badge}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                  <Trophy className="h-3 w-3 text-violet-bright" />
                  {comp.category}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">{comp.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300/90">
                {comp.description}
              </p>
              {comp.highlight && (
                <div className="mt-4 rounded-xl border border-violet-electric/25 bg-violet-electric/10 px-3.5 py-2 text-xs font-medium text-violet-bright">
                  {comp.highlight}
                </div>
              )}
              <a
                href={comp.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-5 w-fit !py-2.5 !text-xs"
              >
                {comp.cta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Centralized Portal */}
      <section>
        <SectionHeading
          eyebrow="Centralized Application Portal"
          title="9 direct registration doorways"
        />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REGISTRATION_PORTAL.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="glass-card glass-card-hover group flex flex-col rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-white group-hover:text-violet-bright transition-colors">
                  {item.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-white" />
              </div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-300/85">
                {item.description}
              </p>
              <span className="mt-4 font-mono text-[11px] text-brandOrange-bright">
                {item.cta} →
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
