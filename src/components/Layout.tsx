import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  MessageCircle,
  Linkedin,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { BRAND } from '../data/interactup';
import { CollaborateModal } from './CollaborateModal';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Ecosystem', to: '/ecosystem' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Students', to: '/students' },
  { label: 'Colleges', to: '/colleges' },
  { label: 'Corporate', to: '/corporate' },
  { label: 'Startups', to: '/entrepreneurship' },
  { label: 'Global', to: '/global' },
  { label: 'About', to: '/about' },
  { label: 'Arena', to: '/arena' },
];

const FOOTER_EXPLORE = [
  { label: 'Home', to: '/' },
  { label: 'Ecosystem & Map', to: '/ecosystem' },
  { label: 'Opportunities & Matchmaker', to: '/opportunities' },
  { label: 'Speaking Arena (30s)', to: '/arena' },
  { label: 'About & Core Committee', to: '/about' },
];

const FOOTER_AUDIENCES = [
  { label: 'For Students', to: '/students' },
  { label: 'For Colleges & Immersion', to: '/colleges' },
  { label: 'Corporate Partners', to: '/corporate' },
  { label: 'Entrepreneurship Launchpad', to: '/entrepreneurship' },
  { label: 'Global Community', to: '/global' },
];

interface LayoutProps {
  children: ReactNode;
}

export function BrandLogo({ showConcept = false }: { showConcept?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Link to="/" className="group flex items-center gap-3 focus-visible:outline-none">
      <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-1 shadow-glass transition group-hover:border-violet-electric/60">
        {!imgFailed ? (
          <img
            src={BRAND.logoUrl}
            alt="InteractUp NGO logo"
            className="h-full w-full object-contain"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="font-display text-sm font-bold text-navy-950">IU</span>
        )}
      </div>
      <div className="flex flex-col">
        <span className="font-display text-lg font-bold leading-none tracking-tight">
          <span className="text-white">INTERACT</span>
          <span className="text-brandOrange-bright">UP</span>
        </span>
        {showConcept ? (
          <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-violet-bright/85">
            {BRAND.conceptLabel}
          </span>
        ) : (
          <span className="mt-0.5 text-[10px] font-medium tracking-wider text-slate-400">
            {BRAND.preloaderTagline}
          </span>
        )}
      </div>
    </Link>
  );
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collabOpen, setCollabOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-navy-950 text-slate-100">
      {/* Subtle grid background */}
      <div className="nexus-grid-bg pointer-events-none fixed inset-0 z-0 opacity-60" />

      {/* Top Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-navy-950/80 backdrop-blur-xl shadow-glass'
            : 'border-b border-transparent bg-navy-950/35 backdrop-blur-md'
        }`}
      >
        <div className="section-container flex h-20 items-center justify-between gap-4">
          <BrandLogo showConcept />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-violet-electric via-brandBlue-cyan to-brandOrange"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 xl:flex">
            <button
              type="button"
              onClick={() => setCollabOpen(true)}
              className="btn-secondary !px-3.5 !py-2 !text-xs"
            >
              Partner With Us
            </button>
            <a
              href={BRAND.whatsappCommunity}
              target="_blank"
              rel="noreferrer"
              className="btn-orange !px-3.5 !py-2 !text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Join
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-100 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-b border-white/10 bg-navy-900/95 backdrop-blur-xl xl:hidden"
            >
              <div className="section-container flex flex-col gap-1 py-4">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'bg-violet-electric/20 text-white border border-violet-electric/35'
                          : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setCollabOpen(true);
                    }}
                    className="btn-secondary w-full"
                  >
                    Partner With Us
                  </button>
                  <a
                    href={BRAND.whatsappCommunity}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-orange w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Join WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 mt-24 border-t border-white/10 bg-navy-900/75 backdrop-blur-xl">
        <div className="section-container py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <BrandLogo />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300/90">
                {BRAND.overview}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                <Sparkles className="h-3 w-3 text-violet-bright" />
                Redesign concept: {BRAND.conceptLabel}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Explore InteractUp
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_EXPLORE.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-slate-300 transition hover:text-violet-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Audiences & Tracks
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_AUDIENCES.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-slate-300 transition hover:text-brandBlue-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Connect & Join
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={BRAND.whatsappCommunity}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-brandOrange-bright"
                  >
                    <MessageCircle className="h-4 w-4 text-brandOrange-bright" />
                    WhatsApp Community
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.whatsappDirect}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-white"
                  >
                    Chat: {BRAND.phoneDisplay}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-brandBlue-bright"
                  >
                    <Linkedin className="h-4 w-4 text-brandBlue-bright" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-violet-bright"
                  >
                    <Instagram className="h-4 w-4 text-violet-bright" />
                    Instagram
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>{BRAND.copyright}</p>
            <p className="text-slate-500">
              Verified identity & content from{' '}
              <a
                href="https://www.interactup.in/"
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-white"
              >
                interactup.in
              </a>
            </p>
          </div>
        </div>
      </footer>

      <CollaborateModal open={collabOpen} onClose={() => setCollabOpen(false)} />
    </div>
  );
}
