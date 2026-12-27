import { useState } from 'react';
import { ArrowUpRight, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { BRAND, COMPETITIONS, type Competition } from '../data/interactup';

type Profile = 'student' | 'builder' | 'finance' | 'speaker';
type Format = 'any' | 'national' | 'circle';

const PROFILE_OPTIONS: Array<{ id: Profile; label: string }> = [
  { id: 'student', label: 'Student (Any Stream)' },
  { id: 'builder', label: 'Startup Builder / Coder' },
  { id: 'finance', label: 'Finance / Strategy Learner' },
  { id: 'speaker', label: 'Debater / Public Speaker' },
];

const FORMAT_OPTIONS: Array<{ id: Format; label: string }> = [
  { id: 'any', label: 'Any Format' },
  { id: 'national', label: 'National Competitions (Unstop)' },
  { id: 'circle', label: 'Live Circles & Challenges' },
];

export function OpportunityMatchmaker() {
  const [profile, setProfile] = useState<Profile>('student');
  const [format, setFormat] = useState<Format>('any');

  const matches: Competition[] = COMPETITIONS.filter((c) => {
    const isUnstop = c.url.includes('unstop.com');
    if (format === 'national' && !isUnstop) return false;
    if (format === 'circle' && isUnstop) return false;

    if (profile === 'builder') return ['Hackathon', 'Competition'].includes(c.category);
    if (profile === 'finance') return ['Finance', 'Competition'].includes(c.category);
    if (profile === 'speaker') return ['Debate', 'Workshop'].includes(c.category);
    return true;
  });

  const shown = matches.length > 0 ? matches : COMPETITIONS.slice(0, 3);

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brandOrange-bright">
            <Compass className="h-3.5 w-3.5" />
            Opportunity Matchmaker
          </span>
          <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Get matched to live InteractUp opportunities
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setProfile('student');
            setFormat('any');
          }}
          className="btn-secondary !px-3.5 !py-2 !text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            1. What best describes you?
          </p>
          <div className="flex flex-wrap gap-2">
            {PROFILE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setProfile(opt.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  profile === opt.id
                    ? 'border-violet-electric/60 bg-violet-electric/20 text-white shadow-glow-violet'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            2. Preferred format?
          </p>
          <div className="flex flex-wrap gap-2">
            {FORMAT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFormat(opt.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  format === opt.id
                    ? 'border-brandOrange/60 bg-brandOrange/20 text-white shadow-glow-orange'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((comp) => (
          <div
            key={comp.id}
            className="flex flex-col rounded-2xl border border-white/10 bg-navy-950/70 p-5 transition hover:border-violet-electric/45"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                <Sparkles className="h-3 w-3" />
                Best Match
              </span>
              <span className="font-mono text-[10px] text-slate-400">{comp.category}</span>
            </div>
            <h4 className="mt-3 text-base font-bold leading-snug text-white">{comp.title}</h4>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-300/85">
              {comp.description}
            </p>
            <a
              href={comp.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brandOrange-bright hover:text-white"
            >
              {comp.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>

      <div className="mt-5 text-xs text-slate-400">
        Looking for peer circles instead?{' '}
        <a
          href={BRAND.whatsappCommunity}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-violet-bright underline decoration-violet-electric/40 underline-offset-4 hover:text-white"
        >
          Join InteractUp&apos;s Official WhatsApp Community
        </a>
      </div>
    </div>
  );
}
