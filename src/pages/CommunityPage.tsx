import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Megaphone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  BRAND,
  COMMITTEE_PRIVILEGES,
  CORE_COMMITTEE,
  GOODWILL_PILLARS,
  IMPACT_METRICS,
  LANDMARK_MILESTONES,
  TESTIMONIALS,
  buildWhatsAppLink,
  type CommitteeMember,
} from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

function MemberCard({ member }: { member: CommitteeMember }) {
  const [imgErr, setImgErr] = useState(false);
  const initials = member.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="glass-card glass-card-hover flex h-full flex-col items-center rounded-2xl p-5 text-center">
      <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-violet-electric/35 bg-gradient-to-br from-violet-electric/25 via-brandBlue-electric/20 to-navy-900">
        {member.image && !imgErr ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            className="h-full w-full object-cover"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-xl font-bold text-white">
            {initials}
          </div>
        )}
      </div>
      <h3 className="mt-4 text-base font-bold text-white">{member.name}</h3>
      <span className="mt-1 inline-flex rounded-full border border-brandOrange/35 bg-brandOrange/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-brandOrange-bright">
        {member.role}
      </span>
      <p className="mt-2.5 text-xs leading-relaxed text-slate-300/85">{member.tagline}</p>
    </div>
  );
}

export function CommunityPage() {
  return (
    <div className="section-container space-y-24 py-14 sm:py-20">
      {/* National Core Committee */}
      <section>
        <SectionHeading
          eyebrow="Leadership & Governance • Tenure 2026–2027"
          title={
            <>
              National <span className="text-gradient-nexus">Core Committee</span>
            </>
          }
          subtitle="All 16 student leaders and core volunteers stewarding InteractUp's national initiatives and peer communities."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {CORE_COMMITTEE.map((member, idx) => (
            <Reveal key={member.name} delay={(idx % 4) * 0.04}>
              <MemberCard member={member} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Executive & Volunteer Privilege Charter */}
      <section>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Executive & Volunteer Privilege Charter"
            title="Core Committee Benefits"
            subtitle="If you are a member of the National Core Committee and are volunteering for the NGO, you receive the following benefits."
          />
          <a
            href={buildWhatsAppLink(
              'Hello InteractUp Team, I would like to volunteer for the NGO and apply to become a Core Committee Member.'
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-orange shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            Volunteer & Join Core Committee
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMMITTEE_PRIVILEGES.map((priv, idx) => (
            <Reveal key={priv.title} delay={idx * 0.04}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <ShieldCheck className="h-5 w-5 text-violet-bright" />
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-brandBlue-cyan">
                    {priv.tag}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{priv.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300/90">
                  {priv.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Impact & Brand Report */}
      <section id="impact" className="space-y-12">
        <SectionHeading
          eyebrow="Institutional Impact & Brand Report"
          title={BRAND.impactHeadline}
          subtitle={BRAND.mission}
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {IMPACT_METRICS.map((m) => (
            <div key={m.label} className="glass-card rounded-2xl p-5">
              <p className="font-display text-3xl font-bold text-gradient-brand">{m.value}</p>
              <p className="mt-1.5 text-sm font-semibold text-white">{m.label}</p>
              <p className="mt-1 text-xs text-slate-400">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* Goodwill Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {GOODWILL_PILLARS.map((p) => (
            <div key={p.title} className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-violet-bright" />
                <h3 className="text-lg font-bold text-white">{p.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">{p.description}</p>
            </div>
          ))}
        </div>

        {/* Landmark Milestones */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brandOrange-bright">
            <Award className="h-4 w-4" />
            Landmark Milestones & Hall of Fame
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {LANDMARK_MILESTONES.map((ms) => (
              <div
                key={ms.title}
                className="rounded-2xl border border-white/10 bg-navy-950/60 p-5"
              >
                <h3 className="font-bold text-white">{ms.title}</h3>
                <p className="mt-2 text-sm text-brandBlue-cyan">{ms.metric}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Voices of Transformation (Role Index) */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-violet-bright">
            <Sparkles className="h-4 w-4" />
            Voices of Transformation
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass-card flex items-center gap-4 rounded-2xl p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-electric/35 bg-violet-electric/15 font-display text-sm font-bold text-violet-bright">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-xs text-slate-300">{t.role}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-500">{t.source}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section>
        <SectionHeading
          eyebrow="Live Hub Console"
          title="Announcements & Newsletters"
          subtitle="Verified updates published on interactup.in/announcements."
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ANNOUNCEMENTS.map((a) => (
            <div key={a.title} className="glass-card glass-card-hover flex flex-col rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-brandOrange-bright">
                <Megaphone className="h-3.5 w-3.5" />
                {a.tag}
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">{a.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300/90">
                {a.description}
              </p>
              <a
                href={a.url.startsWith('/') ? `#impact` : a.url}
                target={a.url.startsWith('http') ? '_blank' : undefined}
                rel={a.url.startsWith('http') ? 'noreferrer' : undefined}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-bright hover:text-white"
              >
                {a.cta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
