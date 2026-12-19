import React, { useState, useEffect } from 'react';
import { X, KeyRound, ShieldCheck, CheckCircle2, Sparkles, Server, Trash2, ExternalLink } from 'lucide-react';
import {
  GEMINI_MODELS,
  type GeminiImageModel,
  getSavedApiKey,
  getSavedModel,
  saveApiKey,
  saveModel,
} from '../lib/gemini';

interface ApiSettingsModalProps {
  open: boolean;
  onClose: () => void;
  serverConfigured: boolean;
  onSaved: (apiKey: string, model: GeminiImageModel) => void;
}

export const ApiSettingsModal: React.FC<ApiSettingsModalProps> = ({
  open,
  onClose,
  serverConfigured,
  onSaved,
}) => {
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState<GeminiImageModel>('gemini-nano-banana-2.1');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setApiKey(getSavedApiKey());
      setModel(getSavedModel());
      setSavedNotice(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveApiKey(apiKey);
    saveModel(model);
    onSaved(apiKey.trim(), model);
    setSavedNotice(true);
    setTimeout(() => {
      onClose();
    }, 650);
  };

  const handleClear = () => {
    setApiKey('');
    saveApiKey('');
    onSaved('', model);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-settings-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_32px_90px_-20px_rgba(15,23,42,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Colorful header ribbon */}
        <div className="bg-gradient-to-r from-[#FF6B00] via-[#E91E63] to-[#0052FF] px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 id="api-settings-title" className="font-display text-xl font-extrabold">
                  Gemini AI Studio Settings
                </h2>
                <p className="text-xs font-medium text-white/90">
                  Configure your API key for photorealistic lift placement
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/35 cursor-pointer"
              aria-label="Close settings modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5 p-6">
          {/* Server Status Badge */}
          <div
            className={`flex items-center gap-3 rounded-2xl border p-3.5 text-xs font-semibold ${
              serverConfigured
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            }`}
          >
            <Server className="h-4.5 w-4.5 shrink-0" />
            <div>
              {serverConfigured ? (
                <span>
                  Server <code>GEMINI_API_KEY</code> is active! You can generate immediately, or
                  override with a personal key below.
                </span>
              ) : (
                <span>
                  No server <code>GEMINI_API_KEY</code> detected. Paste your key below (stored
                  only in your browser) to unlock photorealistic AI renders.
                </span>
              )}
            </div>
          </div>

          {/* API Key Input */}
          <div>
            <label
              htmlFor="gemini-api-key"
              className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-600"
            >
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-[#0052FF]" />
                Gemini API Key
              </span>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold normal-case text-[#0052FF] hover:underline"
              >
                Get Key at AI Studio
                <ExternalLink className="h-3 w-3" />
              </a>
            </label>
            <div className="flex gap-2">
              <input
                id="gemini-api-key"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none transition-all focus:border-[#0052FF] focus:bg-white focus:ring-4 focus:ring-[#0052FF]/15"
              />
              {apiKey && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100 cursor-pointer"
                  title="Clear saved key"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Stored locally in your browser via <code>localStorage</code>. Never sent to any
              third-party server besides Google Gemini API.
            </p>
          </div>

          {/* Model Picker */}
          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600">
              Image Generation Model
            </span>
            <div className="space-y-2">
              {GEMINI_MODELS.map((m) => {
                const active = model === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModel(m.id)}
                    className={`flex w-full items-start justify-between rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#0052FF] bg-[#0052FF]/5 ring-2 ring-[#0052FF]/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900">{m.label}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            active
                              ? 'bg-[#0052FF] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {m.badge}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{m.note}</p>
                    </div>
                    <div
                      className={`mt-1 h-4.5 w-4.5 shrink-0 rounded-full border-2 flex items-center justify-center ${
                        active ? 'border-[#0052FF] bg-[#0052FF]' : 'border-slate-300'
                      }`}
                    >
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#0052FF] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
            >
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Saved!
                </>
              ) : (
                'Save Settings'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
