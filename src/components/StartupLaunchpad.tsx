import { useEffect, useState, type FormEvent } from 'react';
import { CheckSquare, Plus, Rocket, Square, Trash2 } from 'lucide-react';

interface IdeaItem {
  id: string;
  name: string;
  stage: 'Idea' | 'MVP Testing' | 'Co-Founder Search' | 'Pitch Ready';
  note: string;
  doneSteps: string[];
  createdAt: string;
}

const STORAGE_KEY = 'interactup_startup_launchpad_v1';
const CHECKLIST = ['Problem validated', 'MVP scope defined', 'Pitch outline drafted'];
const STAGES: IdeaItem['stage'][] = ['Idea', 'MVP Testing', 'Co-Founder Search', 'Pitch Ready'];

function loadIdeas(): IdeaItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StartupLaunchpad() {
  const [ideas, setIdeas] = useState<IdeaItem[]>(() => loadIdeas());
  const [name, setName] = useState('');
  const [stage, setStage] = useState<IdeaItem['stage']>('Idea');
  const [note, setNote] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [ideas]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const item: IdeaItem = {
      id: `${Date.now()}`,
      name: name.trim(),
      stage,
      note: note.trim(),
      doneSteps: [],
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    };
    setIdeas((prev) => [item, ...prev]);
    setName('');
    setNote('');
    setStage('Idea');
  };

  const toggleStep = (id: string, step: string) => {
    setIdeas((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const exists = item.doneSteps.includes(step);
        return {
          ...item,
          doneSteps: exists
            ? item.doneSteps.filter((s) => s !== step)
            : [...item.doneSteps, step],
        };
      })
    );
  };

  const removeIdea = (id: string) => {
    setIdeas((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-brandOrange-bright">
            <Rocket className="h-3.5 w-3.5" />
            Interactive Startup Launchpad
          </span>
          <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
            Track your venture ideas locally
          </h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-300">
          Saved in browser LocalStorage ({ideas.length})
        </span>
      </div>

      <form onSubmit={handleAdd} className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-12">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Startup / venture title"
          className="rounded-xl border border-white/15 bg-navy-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-electric md:col-span-4"
        />
        <select
          value={stage}
          onChange={(e) => setStage(e.target.value as IdeaItem['stage'])}
          aria-label="Venture stage"
          className="rounded-xl border border-white/15 bg-navy-950/75 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-electric md:col-span-3"
        >
          {STAGES.map((s) => (
            <option key={s} value={s} className="bg-navy-900">
              {s}
            </option>
          ))}
        </select>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="One-line problem or MVP focus"
          className="rounded-xl border border-white/15 bg-navy-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-electric md:col-span-3"
        />
        <button type="submit" className="btn-orange !py-2.5 md:col-span-2">
          <Plus className="h-4 w-4" />
          Save Idea
        </button>
      </form>

      {ideas.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-navy-950/40 p-8 text-center">
          <Rocket className="mx-auto h-8 w-8 text-violet-bright/60" />
          <p className="mt-3 text-sm font-semibold text-white">No saved ventures yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Add an idea above to prepare for InteractUp&apos;s weekly MVP Testing, Co-Founder Matchmaking, and Venture Pitching check-ins.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ideas.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-navy-950/65 p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="rounded-full border border-violet-electric/35 bg-violet-electric/15 px-2.5 py-0.5 font-mono text-[10px] text-violet-bright">
                    {item.stage}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-white">{item.name}</h4>
                  {item.note && <p className="mt-1 text-xs text-slate-300">{item.note}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => removeIdea(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-400 transition hover:border-red-400/40 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                {CHECKLIST.map((step) => {
                  const done = item.doneSteps.includes(step);
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => toggleStep(item.id, step)}
                      className="flex w-full items-center gap-2 text-left text-xs text-slate-300 hover:text-white"
                    >
                      {done ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <span className={done ? 'line-through text-slate-400' : ''}>{step}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 font-mono text-[10px] text-slate-500">Added {item.createdAt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
