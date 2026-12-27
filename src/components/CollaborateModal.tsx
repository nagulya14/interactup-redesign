import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Briefcase, Trophy, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../data/interactup';

interface CollaborateModalProps {
  open: boolean;
  onClose: () => void;
}

const OPTIONS = [
  {
    icon: Building2,
    title: 'College Collaboration / Campus Chapter',
    description:
      'Co-host debates, R&D sprints, live projects, internships, or the New Delhi University Immersion Program.',
    accent: 'text-violet-bright bg-violet-electric/15 border-violet-electric/30',
    message:
      'Hello InteractUp Team, I would like to discuss a College Collaboration / Campus Chapter partnership.',
  },
  {
    icon: Briefcase,
    title: 'Pan-India Live Project & Field Audits',
    description:
      'Partner for Mystery Audits, Fixed Asset Audits, Stock Audits, or Gen-Z market research across 45+ cities.',
    accent: 'text-brandBlue-bright bg-brandBlue-electric/15 border-brandBlue-electric/30',
    message:
      'Hello InteractUp Team, I would like to collaborate on a Pan-India Live Project / Field Audit.',
  },
  {
    icon: Trophy,
    title: 'Branded Competition & Youth Awareness',
    description:
      'Run managed corporate case challenges, pitch battles, campus activations, and youth awareness sprints.',
    accent: 'text-brandOrange-bright bg-brandOrange/15 border-brandOrange/30',
    message:
      'Hello InteractUp Team, I would like to explore a Branded Competition & Youth Awareness campaign.',
  },
];

export function CollaborateModal({ open, onClose }: CollaborateModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="collaborate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 w-full max-w-xl rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow-badge">Partner With InteractUp</span>
                <h3
                  id="collaborate-modal-title"
                  className="mt-3 text-2xl font-bold text-white"
                >
                  Collaborate With Us
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Select a track below to open a pre-filled inquiry on WhatsApp ({BRAND.phoneDisplay}).
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <a
                    key={opt.title}
                    href={buildWhatsAppLink(opt.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-electric/45 hover:bg-white/[0.07]"
                  >
                    <div className={`mt-0.5 rounded-xl border p-2.5 ${opt.accent}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-white group-hover:text-violet-bright transition-colors">
                          {opt.title}
                        </h4>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300/85">
                        {opt.description}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-3.5 w-3.5 text-brandOrange-bright" />
                Direct WhatsApp: {BRAND.phoneDisplay}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="font-medium text-slate-300 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
