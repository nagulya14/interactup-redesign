import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Mic,
  MicOff,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Copy,
  Check,
} from 'lucide-react';
import { BRAND, SPEAKER_PROMPTS, STREAK_LADDER } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';

const MATCH_OPTIONS = [
  {
    id: 'ug',
    label: 'Undergraduate Student (All Streams & Disciplines)',
    recommendation: 'Core Student Community + Fluency & Weekend Sessions',
    description:
      'Start with weekly debates, mock interviews, JAM speaking rounds, and Connect Circles built for college students across every stream.',
    url: BRAND.whatsappCommunity,
    cta: 'Join Official WhatsApp',
  },
  {
    id: 'pg',
    label: 'Postgraduate or Specialized Degree (Any Field)',
    recommendation: 'Mind Nutrients + Valuation & Casing Tracks',
    description:
      'Join focused 6–7 member peer circles unpacking AI workflows, policy & law, healthcare/tech systems, strategy, and valuation.',
    url: 'https://forms.gle/HPDf9FKAobU9k91t7',
    cta: 'Apply to Mind Nutrients',
  },
  {
    id: 'founder',
    label: 'Early Stage Founder or Entrepreneur',
    recommendation: 'Start-Up Group & Blueprint Syndicate',
    description:
      'Plug into weekly peer check-ins covering MVP testing, co-founder matchmaking, and venture pitching.',
    url: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
    cta: 'Open Co-Founder Portal',
  },
  {
    id: 'pro',
    label: 'General Corporate Working Professional',
    recommendation: 'InteractUp Professionals Network',
    description:
      'Access offline city meetups, cross-domain circles, career referrals, and the Saving & Investment Community.',
    url: 'https://forms.gle/VrsZXdP883nYTSEh6',
    cta: 'Register for City Meetups',
  },
  {
    id: 'creative',
    label: 'Creative Writer, Actor, or Artist',
    recommendation: 'Weirdo Theatre Collective & Storytelling Circles',
    description:
      'Build commanding stage expression, vocal projection, and narrative confidence with fellow creative builders.',
    url: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
    cta: 'Join Theatre Collective',
  },
];

export function ArenaPage() {
  // 30s Speaker Booth state
  const [promptIdx, setPromptIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [bars, setBars] = useState<number[]>(Array(18).fill(18));
  const timerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  // Matchmaker state
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  // Streak Ladder state
  const [streakIndex, setStreakIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  const stopAudio = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
    setMicActive(false);
  };

  useEffect(() => {
    if (!running) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompleted(true);
          stopAudio();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running]);

  useEffect(() => {
    if (!running || micActive) return;
    const wave = window.setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(14 + Math.random() * 72)));
    }, 160);
    return () => window.clearInterval(wave);
  }, [running, micActive]);

  useEffect(() => () => stopAudio(), []);

  const startChallenge = async () => {
    setCompleted(false);
    setSecondsLeft(30);
    setRunning(true);

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        setMicActive(true);

        const tick = () => {
          analyser.getByteFrequencyData(data);
          setBars(
            Array.from({ length: 18 }, (_, i) =>
              Math.max(12, Math.min(96, Math.round((data[i] / 255) * 100)))
            )
          );
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        setMicActive(false);
      }
    }
  };

  const resetBooth = () => {
    setRunning(false);
    setCompleted(false);
    setSecondsLeft(30);
    setBars(Array(18).fill(18));
    stopAudio();
    setPromptIdx((p) => (p + 1) % SPEAKER_PROMPTS.length);
  };

  const currentMatch = MATCH_OPTIONS.find((o) => o.id === selectedProfile);
  const currentRank = STREAK_LADDER[streakIndex];

  const generatedPost = `I'm practicing public speaking and leadership inside InteractUp — currently at ${currentRank.label} on the Certificate Streak Ladder! One core principle of the ladder: a loss pauses momentum instead of resetting your progress. Excited to keep building confidence with 6,000+ peers across 45+ campuses. #InteractUp #PublicSpeaking #Leadership`;

  const copyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      {/* 1. 30-Second Speaker Booth */}
      <section>
        <SectionHeading
          eyebrow="Stage Anxiety Annihilator"
          title={
            <>
              The 30-Second <span className="text-gradient-brand">Speaker Booth</span>
            </>
          }
          subtitle="Ditch the speech jitters. Start the challenge, get a spontaneous topic, and speak for 30 seconds to build impromptu confidence."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-electric/30 bg-violet-electric/10 px-3 py-1 font-mono text-[11px] text-violet-bright">
                {micActive ? (
                  <>
                    <Mic className="h-3.5 w-3.5 text-emerald-400" />
                    Live Microphone Active
                  </>
                ) : (
                  <>
                    <MicOff className="h-3.5 w-3.5 text-slate-400" />
                    {running ? 'Visual Timer Mode' : 'Microphone Ready'}
                  </>
                )}
              </span>
              <span className="font-display text-3xl font-bold text-white">
                {String(secondsLeft).padStart(2, '0')}s
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-navy-950/70 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brandOrange-bright">
                Your Spontaneous Prompt
              </p>
              <p className="mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">
                {SPEAKER_PROMPTS[promptIdx]}
              </p>
            </div>

            {/* Real-time Waveform Bars */}
            <div
              className="mt-6 flex h-24 items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-navy-950/50 px-4"
              aria-label="Audio waveform visualizer"
            >
              {bars.map((height, i) => (
                <div
                  key={i}
                  className="w-2 rounded-full bg-gradient-to-t from-violet-deep via-violet-electric to-brandBlue-cyan transition-all duration-150"
                  style={{ height: `${running ? height : 18}%`, opacity: running ? 1 : 0.4 }}
                />
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {!running ? (
                <button type="button" onClick={startChallenge} className="btn-orange">
                  <Mic className="h-4 w-4" />
                  {completed ? 'Try Another Round' : 'Start 30s Challenge'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    stopAudio();
                  }}
                  className="btn-secondary"
                >
                  Pause Timer
                </button>
              )}
              <button type="button" onClick={resetBooth} className="btn-secondary">
                <RotateCcw className="h-4 w-4" />
                New Prompt
              </button>
            </div>
          </div>

          {/* Self-Diagnostic Panel */}
          <div className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brandBlue-cyan">
                Post-Round Reflection
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">
                {completed ? 'Great job finishing your 30s!' : 'Diagnostic Focus'}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                After your 30-second round, reflect on these speaking fundamentals:
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                <li className="rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3">
                  1. Filler words — did you pause cleanly instead of saying &ldquo;um&rdquo;?
                </li>
                <li className="rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3">
                  2. Speaking pace — clear, steady articulation under time pressure.
                </li>
                <li className="rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3">
                  3. Confidence — did you land a clear closing sentence before 0s?
                </li>
              </ul>
            </div>
            <a
              href={BRAND.whatsappCommunity}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-6 w-full !text-xs"
            >
              Practice Live in InteractUp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Find Your Perfect Circle (Matchmaker) */}
      <section>
        <SectionHeading
          eyebrow="Circle Matchmaker"
          title="Find your perfect circle"
          subtitle="What is your current profile? Select the option that fits you best to see your recommended InteractUp vertical."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {MATCH_OPTIONS.map((opt) => {
              const active = selectedProfile === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedProfile(opt.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-violet-electric/60 bg-violet-electric/20 text-white shadow-glow-violet'
                      : 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="text-sm font-semibold sm:text-base">{opt.label}</span>
                  <Compass
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-brandOrange-bright' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="glass-panel flex flex-col justify-center rounded-3xl p-7 lg:col-span-5">
            {currentMatch ? (
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  Recommended Circle
                </span>
                <h3 className="mt-4 text-2xl font-bold text-white">
                  {currentMatch.recommendation}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {currentMatch.description}
                </p>
                <a
                  href={currentMatch.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-orange mt-6"
                >
                  {currentMatch.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="text-center">
                <Compass className="mx-auto h-10 w-10 text-violet-bright/70" />
                <p className="mt-4 text-base font-semibold text-white">
                  Select a profile on the left
                </p>
                <p className="mt-1.5 text-sm text-slate-400">
                  We&apos;ll point you straight to the official InteractUp circle that fits your stage.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Streak Rewards Ladder Simulator */}
      <section>
        <SectionHeading
          eyebrow="Certificate Streak System"
          title="Streak Ladder Simulator"
          subtitle="A loss pauses your momentum — it never resets your rank. Simulate your climb from Bronze 2 to Gold 1 (Max)."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {STREAK_LADDER.map((step, idx) => {
                const reached = idx <= streakIndex;
                const current = idx === streakIndex;
                return (
                  <div
                    key={step.id}
                    className={`rounded-2xl border p-4 transition ${
                      current
                        ? 'border-brandOrange bg-brandOrange/15 shadow-glow-orange'
                        : reached
                          ? 'border-violet-electric/40 bg-violet-electric/15'
                          : 'border-white/10 bg-navy-950/60 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {current ? (
                        <Trophy className="h-4 w-4 text-brandOrange-bright" />
                      ) : (
                        <Shield className="h-4 w-4 text-violet-bright" />
                      )}
                      <span className="font-mono text-[10px] text-slate-400">#{idx + 1}</span>
                    </div>
                    <p className="mt-2 font-bold text-white">{step.label}</p>
                    <p className="text-[11px] text-slate-300">{step.tier} Tier</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setPaused(false);
                  setStreakIndex((prev) => Math.min(STREAK_LADDER.length - 1, prev + 1));
                }}
                className="btn-primary"
              >
                Win Match
              </button>
              <button
                type="button"
                onClick={() => setPaused(true)}
                className="btn-secondary"
              >
                Lose Match (Pause)
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaused(false);
                  setStreakIndex(0);
                }}
                className="btn-secondary"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            {paused && (
              <p className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-200">
                Streak paused at <strong>{currentRank.label}</strong> — rank preserved! Win your next match to resume climbing.
              </p>
            )}
          </div>

          {/* LinkedIn Post Builder */}
          <div className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brandBlue-cyan">
                LinkedIn Portfolio Builder
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">Share your milestone</h3>
              <textarea
                readOnly
                value={generatedPost}
                rows={6}
                className="mt-4 w-full resize-none rounded-2xl border border-white/10 bg-navy-950/70 p-4 text-xs leading-relaxed text-slate-200 outline-none"
              />
            </div>
            <button type="button" onClick={copyPost} className="btn-orange mt-5 w-full">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied Post Content!' : 'Copy Post Content'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
