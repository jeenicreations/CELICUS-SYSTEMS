import React, { useState } from 'react';
import { MessageCircle, CalendarCheck, X } from 'lucide-react';
import { WHATSAPP_SALES_URL, WHATSAPP_SUPPORT_URL } from '../data/lifts';

export const FloatingWhatsApp: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="fixed bottom-3 right-3 z-50 flex flex-col items-end gap-2 sm:bottom-4 sm:right-4">
      {!collapsed && (
        <>
          {/* Secondary: WhatsApp Support & Site Visit */}
          <a
            href={WHATSAPP_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-white/80 bg-white/95 py-1.5 pl-2.5 pr-3.5 text-left shadow-[0_12px_28px_-8px_rgba(0,82,255,0.42)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03]"
            aria-label="WhatsApp Support and Site Visit (+91 98481 27154)"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0052FF] to-[#00C2FF] text-white shadow">
              <CalendarCheck className="h-4 w-4" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-extrabold uppercase tracking-wide text-[#0052FF]">
                Support &amp; Site Visit
              </span>
              <span className="text-[11px] font-bold text-slate-700">+91 98481 27154</span>
            </span>
          </a>

          {/* Primary: WhatsApp Sales & Quotes */}
          <a
            href={WHATSAPP_SALES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] py-1.5 pl-2.5 pr-4 text-left text-white shadow-[0_14px_32px_-8px_rgba(37,211,102,0.72)] ring-2 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03]"
            aria-label="WhatsApp Sales and Quotes (+91 98484 48811)"
          >
            <span className="relative flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-white/20">
              <MessageCircle className="h-4.5 w-4.5" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#FFD54F] ring-2 ring-[#25D366] animate-pulse" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-extrabold uppercase tracking-wide text-white/95">
                Sales &amp; Quotes
              </span>
              <span className="text-[11px] font-extrabold text-white">+91 98484 48811</span>
            </span>
          </a>
        </>
      )}

      {/* Subtle collapse toggle for mobile convenience */}
      <button
        type="button"
        onClick={() => setCollapsed((v) => !v)}
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 text-[11px] font-bold text-slate-600 shadow-md backdrop-blur hover:bg-white cursor-pointer"
        aria-label={collapsed ? 'Show WhatsApp buttons' : 'Minimize WhatsApp buttons'}
      >
        {collapsed ? (
          <>
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
            <span>WhatsApp (2)</span>
          </>
        ) : (
          <>
            <X className="h-3 w-3" />
            <span>Hide</span>
          </>
        )}
      </button>
    </div>
  );
};
