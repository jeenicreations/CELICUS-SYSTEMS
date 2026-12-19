import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  Upload,
  Sparkles,
  Download,
  MessageCircle,
  KeyRound,
  SlidersHorizontal,
  ImagePlus,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  MoveHorizontal,
  Home,
  Layers,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  LIFT_CATEGORIES,
  LIFT_MODELS,
  type LiftCategoryId,
  type LiftModel,
} from '../data/lifts';
import {
  compressImageFile,
  generateLiftVisualization,
  type GeminiImageModel,
  renderInstantDraftComposite,
  urlToBase64,
} from '../lib/gemini';

interface AIVisualizerProps {
  apiKey: string;
  model: GeminiImageModel;
  serverConfigured: boolean;
  externalLiftId: string | null;
  onClearExternalLift: () => void;
  onOpenSettings: () => void;
}

export const AIVisualizer: React.FC<AIVisualizerProps> = ({
  apiKey,
  model,
  serverConfigured,
  externalLiftId,
  onClearExternalLift,
  onOpenSettings,
}) => {
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const compareRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<LiftCategoryId | 'all'>('all');
  const [selectedLift, setSelectedLift] = useState<LiftModel>(LIFT_MODELS[0]);

  const [roomDataUrl, setRoomDataUrl] = useState<string>('');
  const [roomBase64, setRoomBase64] = useState<string>('');
  const [roomMimeType, setRoomMimeType] = useState<string>('image/jpeg');
  const [roomLabel, setRoomLabel] = useState<string>('');

  const [generatedUrl, setGeneratedUrl] = useState<string>('');
  const [generatedMode, setGeneratedMode] = useState<'ai' | 'draft' | null>(null);
  const [sliderPos, setSliderPos] = useState<number>(18);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  // Instant draft placement fine-tuning controls
  const [draftX, setDraftX] = useState(0.32);
  const [draftY, setDraftY] = useState(0.84);
  const [draftScale, setDraftScale] = useState(0.74);

  const hasAiAccess = Boolean(apiKey || serverConfigured);

  const runVisualization = useCallback(
    async (
      lift: LiftModel,
      roomOverride?: { dataUrl: string; base64: string; mimeType: string }
    ) => {
      const targetRoomUrl = roomOverride?.dataUrl ?? roomDataUrl;
      const targetBase64 = roomOverride?.base64 ?? roomBase64;
      const targetMime = roomOverride?.mimeType ?? roomMimeType;

      if (!targetRoomUrl || !targetBase64) {
        setErrorMsg(
          'Upload a home photo, capture one with your camera, or click "Try Sample Duplex Foyer" first!'
        );
        return;
      }

      setErrorMsg(null);
      setIsLoading(true);
      setLoadingStage(
        hasAiAccess
          ? `Analyzing room perspective & lighting for ${lift.shortLabel}...`
          : `Preparing instant draft preview of ${lift.shortLabel}...`
      );

      try {
        if (hasAiAccess) {
          const timer1 = setTimeout(() => {
            setLoadingStage('Matching ceiling height, floor reflections & natural shadows...');
          }, 2200);
          const timer2 = setTimeout(() => {
            setLoadingStage('Blending panoramic glass cabin seamlessly with Gemini AI...');
          }, 4800);

          try {
            const result = await generateLiftVisualization({
              roomBase64: targetBase64,
              roomMimeType: targetMime,
              lift,
              apiKey,
              model,
              useServerProxy: serverConfigured && !apiKey,
            });
            setGeneratedUrl(result.dataUrl);
            setGeneratedMode('ai');
            setSliderPos(20);
          } finally {
            clearTimeout(timer1);
            clearTimeout(timer2);
          }
        } else {
          // Graceful, interactive instant draft placement preview when no key is set yet
          const composite = await renderInstantDraftComposite({
            roomDataUrl: targetRoomUrl,
            liftImageUrl: lift.image,
            offsetX: draftX,
            offsetY: draftY,
            scale: draftScale,
          });
          setGeneratedUrl(composite);
          setGeneratedMode('draft');
          setSliderPos(14);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Something went wrong while rendering.';
        if (message === 'NO_API_KEY') {
          onOpenSettings();
        } else {
          const isQuotaError =
            message.includes('Rate limit') ||
            message.includes('Free Tier') ||
            message.includes('429');
          if (isQuotaError) {
            try {
              const composite = await renderInstantDraftComposite({
                roomDataUrl: targetRoomUrl,
                liftImageUrl: lift.image,
                offsetX: draftX,
                offsetY: draftY,
                scale: draftScale,
              });
              setGeneratedUrl(composite);
              setGeneratedMode('draft');
              setSliderPos(14);
              setErrorMsg(
                'Your Gemini API key is on the Free Tier (0 image renders/day). Showing Instant Draft Preview instead — enable billing at aistudio.google.com/rate-limit to unlock photorealistic AI rendering.'
              );
            } catch {
              setErrorMsg(message);
            }
          } else {
            setErrorMsg(message);
          }
        }
      } finally {
        setIsLoading(false);
        setLoadingStage('');
      }
    },
    [roomDataUrl, roomBase64, roomMimeType, hasAiAccess, apiKey, model, serverConfigured, draftX, draftY, draftScale, onOpenSettings]
  );

  // Re-composite live when adjusting draft sliders
  useEffect(() => {
    if (generatedMode !== 'draft' || !roomDataUrl) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const composite = await renderInstantDraftComposite({
          roomDataUrl,
          liftImageUrl: selectedLift.image,
          offsetX: draftX,
          offsetY: draftY,
          scale: draftScale,
        });
        if (!cancelled) setGeneratedUrl(composite);
      } catch {
        // ignore transient errors
      }
    }, 80);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [draftX, draftY, draftScale, generatedMode, roomDataUrl, selectedLift.image]);

  // Handle "Try in AI Visualizer" triggered from Catalog cards
  useEffect(() => {
    if (!externalLiftId) return;
    const found = LIFT_MODELS.find((l) => l.id === externalLiftId);
    if (found) {
      setSelectedLift(found);
      setActiveCategory(found.category);
      if (roomDataUrl && roomBase64) {
        void runVisualization(found);
      }
    }
    onClearExternalLift();
  }, [externalLiftId, roomDataUrl, roomBase64, runVisualization, onClearExternalLift]);

  const handleRoomFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid JPG, PNG, or WebP image.');
      return;
    }
    setErrorMsg(null);
    setGeneratedUrl('');
    setGeneratedMode(null);
    try {
      const processed = await compressImageFile(file, 1280);
      setRoomDataUrl(processed.dataUrl);
      setRoomBase64(processed.base64);
      setRoomMimeType(processed.mimeType);
      setRoomLabel(file.name || 'Your Home Photo');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleLoadSampleRoom = async () => {
    setErrorMsg(null);
    setGeneratedUrl('');
    setGeneratedMode(null);
    try {
      const sampleUrl = '/assets/sample-room-foyer.jpg';
      const { base64, mimeType } = await urlToBase64(sampleUrl);
      setRoomDataUrl(sampleUrl);
      setRoomBase64(base64);
      setRoomMimeType(mimeType);
      setRoomLabel('Sample Hyderabad Duplex Foyer');
      await runVisualization(selectedLift, { dataUrl: sampleUrl, base64, mimeType });
    } catch {
      setErrorMsg('Could not load sample room photo.');
    }
  };

  const handleSelectLift = (lift: LiftModel) => {
    setSelectedLift(lift);
    if (roomDataUrl && roomBase64) {
      void runVisualization(lift);
    }
  };

  const handleSliderMove = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pct)));
  };

  useEffect(() => {
    if (!isDraggingSlider) return;
    const onMove = (e: MouseEvent) => handleSliderMove(e.clientX);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) handleSliderMove(e.touches[0].clientX);
    };
    const onUp = () => setIsDraggingSlider(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    };
  }, [isDraggingSlider]);

  const handleDownload = () => {
    if (!generatedUrl) return;
    const a = document.createElement('a');
    a.href = generatedUrl;
    a.download = `celcius-systems-${selectedLift.id}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleWhatsAppShare = async () => {
    const cat = CATEGORY_MAP[selectedLift.category];
    const message = `Hi Celcius Systems, I just previewed the ${selectedLift.name} (${cat.name} — ${selectedLift.priceHint}) in my home using your AI Home Lift Visualizer! Please share a detailed quote and site visit slot.`;
    const waUrl = `https://wa.me/919848448811?text=${encodeURIComponent(message)}`;

    // Try native Web Share with image file on mobile browsers if available
    if (generatedUrl && navigator.share && navigator.canShare) {
      try {
        const res = await fetch(generatedUrl);
        const blob = await res.blob();
        const file = new File([blob], `celcius-${selectedLift.id}.jpg`, {
          type: blob.type || 'image/jpeg',
        });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Celcius Systems Home Lift Preview',
            text: message,
            files: [file],
          });
          return;
        }
      } catch {
        // Fallback smoothly to WhatsApp deep link
      }
    }
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const filteredModels =
    activeCategory === 'all'
      ? LIFT_MODELS
      : LIFT_MODELS.filter((m) => m.category === activeCategory);

  const selectedCatMeta = CATEGORY_MAP[selectedLift.category];

  return (
    <section
      id="ai-visualizer"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      {/* Decorative soft vibrant blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#FF6B00]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-12 h-96 w-96 rounded-full bg-[#0052FF]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E91E63] to-[#0052FF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by Gemini AI
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            See This Lift In Your Home{' '}
            <span className="bg-gradient-to-r from-[#FF6B00] via-[#E91E63] to-[#0052FF] bg-clip-text text-transparent">
              (AI Visualizer)
            </span>
          </h2>
          <p className="mt-3 text-base font-medium text-slate-600 sm:text-lg">
            Upload a photo of your living room, foyer, or duplex staircase — then click any lift
            model on the right to see it seamlessly placed in your space!
          </p>

          {/* Compact AI Engine Status Bar */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
            {hasAiAccess ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Gemini Photorealistic AI Ready ({model.replace('gemini-', '')})
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700">
                <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                Instant Draft Mode Active • Add Gemini API Key for Photorealistic AI Blend
              </span>
            )}
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold text-white transition-transform hover:scale-105 cursor-pointer"
            >
              <KeyRound className="h-3 w-3" />
              {hasAiAccess ? 'API Settings' : 'Add Gemini Key'}
            </button>
          </div>
        </motion.div>

        {/* Two-Column Interactive Studio */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Upload / Camera & Live Before/After Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass-card flex flex-col rounded-[2rem] p-4 sm:p-6 lg:col-span-7"
          >
            {/* Top Controls Row */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => uploadInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0052FF] to-[#00C2FF] px-4 py-2 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-[1.03] cursor-pointer sm:text-sm"
                >
                  <Upload className="h-4 w-4" />
                  Upload Home Photo
                </button>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E91E63] to-[#FF5C8D] px-4 py-2 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-[1.03] cursor-pointer sm:text-sm"
                >
                  <Camera className="h-4 w-4" />
                  Use Camera
                </button>
                <button
                  type="button"
                  onClick={handleLoadSampleRoom}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition-all hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer"
                >
                  <Home className="h-3.5 w-3.5" />
                  Try Sample Room
                </button>
              </div>

              {roomDataUrl && (
                <button
                  type="button"
                  onClick={() => void runVisualization(selectedLift)}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-transform hover:scale-[1.03] disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  {hasAiAccess ? 'Re-render AI' : 'Update Preview'}
                </button>
              )}

              {/* Hidden file inputs */}
              <input
                ref={uploadInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  void handleRoomFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  void handleRoomFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </div>

            {/* Main Framed Preview Canvas */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingFile(false);
                void handleRoomFile(e.dataTransfer.files?.[0]);
              }}
              className={`relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border-2 transition-all ${
                isDraggingFile
                  ? 'border-[#0052FF] bg-[#0052FF]/5 scale-[1.01]'
                  : 'border-slate-200/80 bg-gradient-to-br from-slate-100 via-white to-slate-100'
              } shadow-inner`}
            >
              {!roomDataUrl ? (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#FF6B00] via-[#E91E63] to-[#0052FF] text-white shadow-[0_18px_40px_-10px_rgba(0,82,255,0.45)] animate-float-slow">
                    <ImagePlus className="h-9 w-9" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                    Drop Your Living Room Photo Here
                  </h3>
                  <p className="mt-2 max-w-sm text-sm font-medium text-slate-600">
                    JPG or PNG works best. Capture your foyer, stairwell, or open corner and watch
                    your chosen lift appear inside!
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => uploadInputRef.current?.click()}
                      className="rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                      Choose Photo
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadSampleRoom}
                      className="rounded-full border-2 border-[#0052FF] bg-white px-5 py-2.5 text-sm font-extrabold text-[#0052FF] transition-all hover:bg-[#0052FF] hover:text-white cursor-pointer"
                    >
                      Instant Demo With Sample Villa
                    </button>
                  </div>
                </div>
              ) : generatedUrl ? (
                /* Before / After Comparison Slider */
                <div
                  ref={compareRef}
                  className="relative h-full w-full select-none overflow-hidden cursor-ew-resize"
                  onMouseDown={(e) => {
                    setIsDraggingSlider(true);
                    handleSliderMove(e.clientX);
                  }}
                  onTouchStart={(e) => {
                    setIsDraggingSlider(true);
                    if (e.touches[0]) handleSliderMove(e.touches[0].clientX);
                  }}
                >
                  {/* AFTER (Generated Lift inside Room) */}
                  <img
                    src={generatedUrl}
                    alt={`${selectedLift.name} placed inside your home`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />

                  {/* BEFORE (Original Room clipped to sliderPos) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <img
                      src={roomDataUrl}
                      alt="Original room photo before lift installation"
                      className="h-full w-full object-cover"
                      draggable={false}
                    />
                  </div>

                  {/* Labels */}
                  <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white backdrop-blur">
                    Before
                  </span>
                  <span
                    className="pointer-events-none absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow backdrop-blur"
                    style={{ background: selectedCatMeta.gradient }}
                  >
                    {generatedMode === 'ai' ? 'After • Gemini AI' : 'After • Draft Preview'}
                  </span>

                  {/* Slider Vertical Handle */}
                  <div
                    className="pointer-events-none absolute inset-y-0 w-1 bg-white shadow-[0_0_16px_rgba(15,23,42,0.55)]"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#FF6B00] via-[#E91E63] to-[#0052FF] text-white shadow-[0_8px_24px_rgba(15,23,42,0.4)]">
                      <MoveHorizontal className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              ) : (
                /* Uploaded room photo ready — prompt user to pick a lift */
                <div className="relative h-full w-full">
                  <img
                    src={roomDataUrl}
                    alt="Uploaded home interior"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/50 bg-slate-950/65 p-3.5 text-white backdrop-blur-md">
                    <div className="text-xs font-semibold">
                      <span className="font-extrabold text-[#FFD54F]">Ready!</span> Now click any
                      lift model on the right to place it inside{' '}
                      <span className="underline">{roomLabel || 'your room'}</span>.
                    </div>
                    <button
                      type="button"
                      onClick={() => void runVisualization(selectedLift)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB800] px-4 py-1.5 text-xs font-extrabold text-white shadow hover:scale-105 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Visualize {selectedLift.shortLabel}
                    </button>
                  </div>
                </div>
              )}

              {/* Animated 3D Gemini Loading Overlay */}
              {isLoading && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-slate-950/65 backdrop-blur-sm">
                  {/* Scanning laser line */}
                  <div className="animate-scan-beam pointer-events-none absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#00C2FF] to-transparent shadow-[0_0_24px_#00C2FF]" />

                  {/* 3D Rotating multi-color rings */}
                  <div className="relative mb-5 h-24 w-24">
                    <div
                      className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#FF6B00] border-r-[#FFD54F]"
                      style={{ animationDuration: '1.2s' }}
                    />
                    <div
                      className="absolute inset-2 animate-spin rounded-full border-4 border-transparent border-b-[#00C2FF] border-l-[#0052FF]"
                      style={{ animationDuration: '1.7s', animationDirection: 'reverse' }}
                    />
                    <div
                      className="absolute inset-4 animate-spin rounded-full border-4 border-transparent border-t-[#E91E63] border-r-[#FF5C8D]"
                      style={{ animationDuration: '2.1s' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="h-7 w-7 text-white animate-pulse" />
                    </div>
                  </div>

                  <p className="font-display text-lg font-extrabold text-white">
                    {hasAiAccess ? 'Gemini AI Is Designing Your Lift' : 'Compositing Lift Preview'}
                  </p>
                  <p className="mt-1 max-w-xs px-4 text-center text-xs font-medium text-white/85">
                    {loadingStage}
                  </p>
                </div>
              )}
            </div>

            {/* Draft Position Sliders (visible in Draft Preview mode) */}
            {generatedMode === 'draft' && generatedUrl && (
              <div className="mt-4 rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 to-orange-50/90 p-3.5">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Adjust Draft Placement
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#0052FF] px-3 py-1 text-[11px] font-extrabold text-white shadow cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    Switch to Gemini AI Photorealism
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className="flex flex-col gap-1 text-[11px] font-bold text-slate-700">
                    Horizontal Position ({Math.round(draftX * 100)}%)
                    <input
                      type="range"
                      min={0.12}
                      max={0.88}
                      step={0.01}
                      value={draftX}
                      onChange={(e) => setDraftX(Number(e.target.value))}
                      className="accent-[#FF6B00]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[11px] font-bold text-slate-700">
                    Floor Baseline ({Math.round(draftY * 100)}%)
                    <input
                      type="range"
                      min={0.55}
                      max={0.98}
                      step={0.01}
                      value={draftY}
                      onChange={(e) => setDraftY(Number(e.target.value))}
                      className="accent-[#0052FF]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[11px] font-bold text-slate-700">
                    Lift Height ({Math.round(draftScale * 100)}%)
                    <input
                      type="range"
                      min={0.35}
                      max={0.92}
                      step={0.01}
                      value={draftScale}
                      onChange={(e) => setDraftScale(Number(e.target.value))}
                      className="accent-[#E91E63]"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Error Alert */}
            {errorMsg && (
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div className="flex-1">{errorMsg}</div>
                <button
                  type="button"
                  onClick={() => setErrorMsg(null)}
                  className="font-extrabold text-rose-600 hover:underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Bottom Selected Lift Info + Download & WhatsApp Share */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedLift.image}
                  alt={selectedLift.name}
                  className="h-12 w-10 rounded-lg border border-slate-200 bg-white object-contain p-0.5"
                />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide" style={{ color: selectedCatMeta.accentHex }}>
                    {selectedCatMeta.shortName}
                  </div>
                  <div className="font-display text-sm font-extrabold text-slate-900">
                    {selectedLift.name}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500">
                    {selectedLift.capacity} • {selectedLift.priceHint}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!generatedUrl}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => void handleWhatsAppShare()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(37,211,102,0.65)] transition-transform hover:scale-[1.03] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send This Preview on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Lift Model Selector Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass-card flex flex-col rounded-[2rem] p-4 sm:p-5 lg:col-span-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#E91E63] text-white shadow">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    Choose a Lift Model
                  </h3>
                  <p className="text-[11px] font-medium text-slate-500">
                    Click any card to auto-render inside your photo
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-slate-700">
                {LIFT_MODELS.length} Models
              </span>
            </div>

            {/* Category Filter Pills */}
            <div className="mb-3 flex flex-wrap gap-1.5 pb-1">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-slate-900 text-white shadow'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All ({LIFT_MODELS.length})
              </button>
              {LIFT_CATEGORIES.map((cat) => {
                const count = LIFT_MODELS.filter((m) => m.category === cat.id).length;
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    style={active ? { background: cat.gradient } : undefined}
                    className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition-all cursor-pointer ${
                      active
                        ? 'text-white shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.shortName.replace(' Home Lift', '').replace(' Lift', '').replace(' Elevator', '')} ({count})
                  </button>
                );
              })}
            </div>

            {/* Scrollable Model Thumbnail Grid */}
            <div className="custom-scrollbar grid max-h-[560px] auto-rows-max grid-cols-2 gap-2.5 overflow-y-auto pr-1 pb-2">
              {filteredModels.map((lift) => {
                const cat = CATEGORY_MAP[lift.category];
                const isSelected = selectedLift.id === lift.id;
                return (
                  <button
                    key={lift.id}
                    type="button"
                    onClick={() => handleSelectLift(lift)}
                    disabled={isLoading}
                    className={`group relative flex h-auto shrink-0 flex-col rounded-2xl border-2 bg-white p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-70 cursor-pointer ${
                      isSelected
                        ? `${cat.ringClass} ring-2 shadow-lg`
                        : 'border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    {/* Accent Top Tag */}
                    <span
                      className="mb-1.5 inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white"
                      style={{ background: cat.gradient }}
                    >
                      {cat.shortName.replace(' Home Lift', '').replace(' Elevator', '')}
                    </span>

                    {/* Lift Product Photo */}
                    <div className="relative flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-slate-50 to-slate-100/70">
                      <img
                        src={lift.image}
                        alt={lift.name}
                        className="lift-blend-white h-full w-auto object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      {isSelected && (
                        <span
                          className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-white shadow"
                          style={{ background: cat.gradient }}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>

                    {/* Title & Finish */}
                    <div className="mt-2 px-0.5">
                      <div className="font-display text-xs font-extrabold leading-snug text-slate-900">
                        {lift.shortLabel}
                      </div>
                      <div className="mt-0.5 text-[10px] font-medium leading-tight text-slate-500">
                        {lift.colorFinish}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
