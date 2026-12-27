import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Mic,
} from 'lucide-react';
import { BRAND, ECOSYSTEMS, WORK_PROMISES } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export function StudentsPage() {
  const studentPromise = WORK_PROMISES.find((w) => w.id === 'students')!;
  const studentCircles = ECOSYSTEMS.filter((e) =>
    ['core-student', 'fluency-sessions', 'mind-nutrients', 'theatre-group', 'connect-circle', 'linkedin-branding'].includes(e.id)
  );

  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="For Students Across Every Discipline"
            title={
              <>
                Build confidence, <span className="text-gradient-nexus">skills & real execution</span>
              </>
            }
            subtitle="Open to students across Engineering, Medical, Law, Management, Commerce, Arts & Sciences — with free core speaking clubs, debates, mock interviews, and peer circles."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BRAND.whatsappCommunity}
              target="_blank"
              rel="noreferrer"
              className="btn-orange"
            >
              <MessageCircle className="h-4 w-4" />
              Join Official WhatsApp
            </a>
            <Link to="/arena" className="btn-primary">
              <Mic className="h-4 w-4" />
              Try 30s Speaker Booth
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-brandOrange-bright">
              Student Promise
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">{studentPromise.title}</h2>
            <ul className="mt-5 space-y-3">
              {studentPromise.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-bright" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Link to="/opportunities" className="btn-secondary mt-6 w-full !text-xs">
              Explore Live Competitions
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <section>
        <SectionHeading
          eyebrow="Core Student Circles"
          title="Where students start inside InteractUp"
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {studentCircles.map((circle, idx) => (
            <Reveal key={circle.id} delay={idx * 0.05}>
              <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-brandBlue-cyan">
                    {circle.tagline}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-slate-300">
                    {circle.access}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{circle.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300/90">
                  {circle.description}
                </p>
                {circle.link && (
                  <a
                    href={circle.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-bright hover:text-white"
                  >
                    Apply / Join
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
