import React from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { ConsentDecision } from '../utils/analytics';

interface CookieConsentBannerProps {
  isOpen: boolean;
  onDecision: (decision: ConsentDecision) => void;
  onDismiss: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  isOpen,
  onDecision,
  onDismiss,
}) => {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-sm z-40 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-md p-4 shadow-xl text-slate-800"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
          <ShieldCheck className="h-4 w-4 text-lime-700 shrink-0" />
          <span>Analytics Cookies</span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close cookie notice"
          className="rounded-md p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-slate-600">
        We use Google Analytics to measure UK traffic and improve our solar and renewable service pages. No advertising cookies are used.
      </p>

      <div className="mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onDecision('granted')}
          className="flex-1 rounded-lg bg-gradient-to-r from-[#6BB81C] via-[#99CC14] to-[#DCE627] px-3 py-2 text-xs font-bold text-slate-950 hover:brightness-105 transition-all cursor-pointer"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => onDecision('denied')}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          Decline
        </button>
      </div>
    </aside>
  );
};
