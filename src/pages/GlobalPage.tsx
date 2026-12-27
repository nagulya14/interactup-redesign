import { ArrowUpRight, Globe2, Instagram, Linkedin, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, PAN_INDIA_HUBS } from '../data/interactup';
import { SectionHeading } from '../components/SectionHeading';

export function GlobalPage() {
  return (
    <div className="section-container space-y-20 py-14 sm:py-20">
      <SectionHeading
        eyebrow="Global Community"
        title={
          <>
            Cross-border delegates & <span className="text-gradient-nexus">city chapters</span>
          </>
        }
        subtitle="InteractUp International connects campus students and builders worldwide through monthly international youth conferences, virtual speaking rooms, and offline city meetups."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass-card glass-card-hover rounded-2xl p-6">
          <Globe2 className="h-6 w-6 text-brandBlue-cyan" />
          <h2 className="mt-4 text-xl font-bold text-white">InteractUp International</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Monthly international youth conferences and cross-border delegate exchange platforms open to students and young leaders globally.
          </p>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-6">
          <MapPin className="h-6 w-6 text-brandOrange-bright" />
          <h2 className="mt-4 text-xl font-bold text-white">Pan-India City Chapters</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Active member hubs and offline Connect Circle meetups across 45+ cities and campuses in India.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {PAN_INDIA_HUBS.map((city) => (
              <span
                key={city}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-200"
              >
                {city}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-6">
          <MessageCircle className="h-6 w-6 text-violet-bright" />
          <h2 className="mt-4 text-xl font-bold text-white">Connect Circle Network</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            Curated wellness and fellowship circles of 10–12 peers designed for non-transactional friendships across campuses and cities.
          </p>
          <a
            href="https://forms.gle/EJ5njy2RpcLyCZdo7"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-bright hover:text-white"
          >
            Register for Connect Circle
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Official Channels */}
      <div className="glass-panel rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white">Join Official InteractUp Channels</h3>
        <p className="mt-2 text-sm text-slate-300">
          Direct community access across WhatsApp, LinkedIn, and Instagram.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={BRAND.whatsappCommunity} target="_blank" rel="noreferrer" className="btn-orange">
            <MessageCircle className="h-4 w-4" />
            WhatsApp Community
          </a>
          <a href={BRAND.linkedin} target="_blank" rel="noreferrer" className="btn-primary">
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="btn-secondary">
            <Instagram className="h-4 w-4" />
            Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
