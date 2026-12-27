import { ArrowUpRight, Flame, Rocket } from 'lucide-react';
import { COMPETITIONS, WORK_PROMISES } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { StartupLaunchpad } from '../components/StartupLaunchpad';

export function EntrepreneurshipPage() {
  const startupPromise = WORK_PROMISES.find((w) => w.id === 'startups')!;
  const founderComp = COMPETITIONS.find((c) => c.id === 'be-a-co-founder');

  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Entrepreneurship & Builders Launchpad"
            title={
              <>
                Build, test & pitch with <span className="text-gradient-brand">fellow founders</span>
              </>
            }
            subtitle="InteractUp's Start-Up Group and Blueprint Syndicate host weekly peer check-ins focused on MVP Testing, Co-Founder Matchmaking, and Venture Pitching."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://forms.gle/HYiU5XBBmQqhFTzx6"
              target="_blank"
              rel="noreferrer"
              className="btn-orange"
            >
              <Rocket className="h-4 w-4" />
              Submit Pitch Deck
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brandOrange/35 bg-brandOrange/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-brandOrange-bright">
              <Flame className="h-3 w-3" />
              Featured Opportunity
            </span>
            {founderComp && (
              <>
                <h2 className="mt-4 text-xl font-bold text-white">{founderComp.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {founderComp.description}
                </p>
                <a
                  href={founderComp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-5 !py-2.5 !text-xs"
                >
                  {founderComp.cta}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {startupPromise.highlights.map((h) => (
          <div key={h} className="glass-card rounded-2xl p-5 text-sm font-semibold text-white">
            {h}
          </div>
        ))}
      </div>

      {/* Interactive LocalStorage Launchpad */}
      <StartupLaunchpad />
    </div>
  );
}
