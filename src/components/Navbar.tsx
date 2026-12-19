import React, { useEffect, useState } from 'react';
import { Menu, X, Sparkles, KeyRound, MessageCircle } from 'lucide-react';
import { WHATSAPP_SALES_URL } from '../data/lifts';

interface NavbarProps {
  onOpenSettings: () => void;
  hasApiKey: boolean;
}

const NAV_LINKS = [
  { label: 'AI Visualizer', href: '#ai-visualizer', highlight: true },
  { label: 'Lift Showcase', href: '#catalog' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Brands', href: '#brands' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSettings, hasApiKey }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-2.5' : 'bg-white/90 backdrop-blur-md border-b border-white/70 py-3 shadow-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Separate Header Logo (clean white badge, separate from hero video) */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2 rounded-2xl bg-white px-2.5 py-1.5 shadow-[0_4px_16px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70 transition-transform duration-300 hover:scale-[1.02]"
          aria-label="Celcius Systems Since 2005 Home"
        >
          <img
            src="/assets/celcius-logo.png"
            alt="Celcius Systems Since 2005"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                link.highlight
                  ? 'bg-gradient-to-r from-[#FF6B00]/12 to-[#0052FF]/12 text-[#0052FF] hover:from-[#FF6B00]/20 hover:to-[#0052FF]/20'
                  : 'text-slate-700 hover:bg-slate-100/80 hover:text-[#0052FF]'
              }`}
            >
              {link.highlight && (
                <Sparkles className="mr-1.5 inline-block h-3.5 w-3.5 text-[#FF6B00]" />
              )}
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={onOpenSettings}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
              hasApiKey
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#0052FF]/40 hover:text-[#0052FF]'
            }`}
            title="Configure Gemini API Key for AI Home Lift Visualizer"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>{hasApiKey ? 'AI Ready' : 'AI Key'}</span>
          </button>

          <a
            href={WHATSAPP_SALES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(37,211,102,0.65)] transition-all hover:scale-[1.03] hover:shadow-[0_12px_24px_-6px_rgba(37,211,102,0.8)]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Get Quote</span>
          </a>

          <a
            href="#contact"
            className="hidden items-center rounded-full bg-gradient-to-r from-[#0052FF] to-[#00C2FF] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(0,82,255,0.6)] transition-all hover:scale-[1.03] xl:inline-flex"
          >
            Site Visit
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenSettings}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border sm:hidden cursor-pointer ${
              hasApiKey
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
            aria-label="Gemini API Settings"
          >
            <KeyRound className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800 transition-colors hover:bg-slate-200 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 backdrop-blur-xl px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  link.highlight
                    ? 'bg-gradient-to-r from-[#FF6B00]/10 to-[#0052FF]/10 text-[#0052FF]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.highlight && <Sparkles className="h-4 w-4 text-[#FF6B00]" />}
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
            <a
              href={WHATSAPP_SALES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] px-3 py-2.5 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Quote
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-xl bg-gradient-to-r from-[#0052FF] to-[#00C2FF] px-3 py-2.5 text-xs font-bold text-white"
            >
              Request Site Visit
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
