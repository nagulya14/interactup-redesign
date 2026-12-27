import { useState, type FormEvent } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  IndianRupee,
  MapPin,
  MessageCircle,
  Users,
} from 'lucide-react';
import { BRAND, CAMPUS_BENEFITS, buildWhatsAppLink } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const SPECS = [
  { icon: CalendarDays, label: 'Duration', value: '2–7 Days (Flexible)' },
  { icon: Users, label: 'Cohort Size', value: '20+ Students' },
  { icon: MapPin, label: 'Location', value: 'New Delhi' },
  { icon: IndianRupee, label: 'Starting From', value: '₹3,000 / student / day' },
];

export function ImmersionPage() {
  const [university, setUniversity] = useState('');
  const [coordinator, setCoordinator] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cohortSize, setCohortSize] = useState('20');
  const [month, setMonth] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      'Hello InteractUp Team — University Immersion Proposal Request (New Delhi Edition)',
      `University / College: ${university}`,
      `Faculty / Coordinator: ${coordinator}`,
      `Official Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Cohort Size: ${cohortSize}`,
      month ? `Preferred Month: ${month}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      {/* Hero */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="eyebrow-badge">Institutional Experiential Learning • New Delhi</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Where academic theory meets{' '}
            <span className="text-gradient-brand">real-world execution.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and structured behavioural observation.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SPECS.map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.label} className="glass-card rounded-2xl p-4">
                  <Icon className="h-5 w-5 text-brandBlue-cyan" />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">{spec.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Proposal Form */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl border border-brandOrange/35 bg-brandOrange/15 p-2 text-brandOrange-bright">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Request University Proposal</h2>
                <p className="text-xs text-slate-400">Continues directly on WhatsApp ({BRAND.phoneDisplay})</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  University / College Name
                </label>
                <input
                  required
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="Enter institution name"
                  className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-electric"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Faculty / Coordinator
                </label>
                <input
                  required
                  value={coordinator}
                  onChange={(e) => setCoordinator(e.target.value)}
                  placeholder="Coordinator name & role"
                  className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-electric"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Official Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="faculty@university.edu"
                    className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-electric"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Phone / WhatsApp
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-electric"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Cohort Size
                  </label>
                  <input
                    type="number"
                    min={20}
                    required
                    value={cohortSize}
                    onChange={(e) => setCohortSize(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-violet-electric"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Preferred Month
                  </label>
                  <input
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    placeholder="e.g. February 2027"
                    className="w-full rounded-xl border border-white/15 bg-navy-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-electric"
                  />
                </div>
              </div>

              <button type="submit" className="btn-orange w-full">
                <MessageCircle className="h-4 w-4" />
                Continue to WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Partnership Benefits */}
      <div>
        <SectionHeading
          eyebrow="University Partnership Charter"
          title="7 core benefits for partner institutions"
          subtitle="Practical Learning. Real-World Exposure. Personal Growth."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAMPUS_BENEFITS.map((b, idx) => (
            <Reveal key={b.number} delay={idx * 0.04}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-gradient-brand">
                    {b.number}
                  </span>
                  <span className="rounded-full border border-violet-electric/30 bg-violet-electric/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet-bright">
                    {b.tag}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300/90">
                  {b.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Included in institutional partnerships
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
