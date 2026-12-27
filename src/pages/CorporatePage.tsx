import { useState } from 'react';
import { Briefcase, MapPin, MessageCircle, Users } from 'lucide-react';
import {
  BRAND,
  LIVE_PROJECT_TRACKS,
  PAN_INDIA_HUBS,
  buildWhatsAppLink,
} from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';
import { CollaborateModal } from '../components/CollaborateModal';
import { Reveal } from '../components/Reveal';

export function CorporatePage() {
  const [collabOpen, setCollabOpen] = useState(false);

  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionHeading
            eyebrow="Corporate Partners & Live Projects"
            title={
              <>
                Pan-India field execution across <span className="text-gradient-brand">45+ cities</span>
              </>
            }
            subtitle="Partner with InteractUp's trained multidisciplinary student taskforces for Mystery Audits, Fixed Asset Audits, Stock Audits, Gen-Z market research, campus activations, and managed competitions."
          />
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <button type="button" onClick={() => setCollabOpen(true)} className="btn-orange">
            <Briefcase className="h-4 w-4" />
            Partner With Us
          </button>
          <a
            href={buildWhatsAppLink(
              'Hello InteractUp Team, I would like to discuss a corporate collaboration / live project.'
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <MessageCircle className="h-4 w-4" />
            {BRAND.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Pan-India Hubs */}
      <div className="flex flex-wrap gap-2.5">
        {PAN_INDIA_HUBS.map((city) => (
          <span
            key={city}
            className="inline-flex items-center gap-1.5 rounded-full border border-brandBlue-electric/35 bg-brandBlue-electric/10 px-3.5 py-1.5 text-xs font-medium text-brandBlue-bright"
          >
            <MapPin className="h-3.5 w-3.5" />
            {city}
          </span>
        ))}
      </div>

      {/* 6 Verified Execution Tracks */}
      <section>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LIVE_PROJECT_TRACKS.map((track, idx) => (
            <Reveal key={track.id} delay={idx * 0.05}>
              <article className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6">
                <span className="font-mono text-[10px] uppercase tracking-wider text-brandOrange-bright">
                  {track.status}
                </span>
                <h2 className="mt-2.5 text-xl font-bold text-white">{track.title}</h2>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Users className="h-3.5 w-3.5" />
                  {track.team}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300/90">
                  {track.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CollaborateModal open={collabOpen} onClose={() => setCollabOpen(false)} />
    </div>
  );
}
