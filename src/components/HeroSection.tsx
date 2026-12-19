import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  CalendarCheck,
  Award,
  Building,
  ThumbsUp,
  ArrowDown,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { WHATSAPP_SALES_URL, WHATSAPP_SUPPORT_URL } from '../data/lifts';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-triggered parallax depth scale & fade
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.72, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const statsY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[68px] sm:pt-[72px]"
    >
      {/* Full-bleed auto-playing Hero Video with Scroll-Triggered Parallax */}
      <motion.div
        style={{ scale: videoScale, y: videoY, opacity: videoOpacity }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <video
          ref={videoRef}
          src="/assets/hero-video.mp4"
          poster="/assets/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center"
        />
        {/* Crisp vibrant gradient scrim — keeps video colors vivid while ensuring razor-sharp UI readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/15 to-slate-950/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/45 via-transparent to-transparent"
        />
      </motion.div>

      {/* Top overlay status + video controls */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-lg sm:text-sm"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFD54F] shadow-[0_0_12px_#FF9E2C]" />
          Authorized PVE Vacuum Elevator Distributors • Telangana &amp; AP
        </motion.div>

        {/* Crisp Mute/Unmute & Play/Pause controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/35 cursor-pointer shadow-lg"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            title={isPlaying ? 'Pause background video' : 'Play background video'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/40 bg-white/20 px-3.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/35 cursor-pointer shadow-lg"
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
        </div>
      </div>

      {/* Main Hero Overlay Headline & Glowing CTAs */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col items-start px-4 py-10 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-2xl rounded-[2rem] border border-white/30 bg-slate-950/30 p-6 backdrop-blur-md shadow-[0_30px_80px_-20px_rgba(15,23,42,0.55)] sm:p-8 lg:p-10"
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
              Vacuum
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#0052FF] to-[#00C2FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
              Capsule
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#E91E63] to-[#FF5C8D] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
              Square
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FFD54F] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-900 shadow">
              Hydraulic
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Elevating Beautiful{' '}
            <span className="bg-gradient-to-r from-[#FFD54F] via-[#FF9E2C] to-[#00C2FF] bg-clip-text text-transparent">
              Homes Since 2005
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-white/95 sm:text-lg">
            Experience 360° panoramic <strong>PVE Vacuum Elevators (USA)</strong>, Capsule,
            Square Glass &amp; Hydraulic home lifts — no pit, no headroom, no civil shaft.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#ai-visualizer"
              className="animate-cta-glow group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#FF851B] to-[#FFB800] px-6 py-3.5 text-sm font-extrabold text-white transition-transform duration-200 hover:scale-[1.04] sm:text-base"
            >
              <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
              Try AI Home Lift Visualizer
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/95 px-6 py-3.5 text-sm font-extrabold text-[#0052FF] shadow-xl transition-all duration-200 hover:scale-[1.04] hover:bg-white sm:text-base"
            >
              <CalendarCheck className="h-5 w-5" />
              Request a Site Visit
            </a>
          </div>

          {/* Dual WhatsApp quick links in Hero */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/20 pt-4">
            <a
              href={WHATSAPP_SALES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/90 px-3.5 py-1.5 text-xs font-bold text-white shadow backdrop-blur hover:bg-[#25D366]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Sales &amp; Quotes: +91 98484 48811
            </a>
            <a
              href={WHATSAPP_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-bold text-white ring-1 ring-white/40 backdrop-blur hover:bg-white/30"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Site Visit Support: +91 98481 27154
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating 3D Stats Bar at bottom of Hero */}
      <motion.div
        style={{ y: statsY }}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.25 }}
        className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-6 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-3 rounded-[2rem] border border-white/70 bg-white/92 p-3 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] sm:grid-cols-3 sm:gap-4 sm:p-4">
          <div className="group flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#FF6B00]/10 to-[#FF9E2C]/15 p-3.5 ring-1 ring-[#FF6B00]/20 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] text-white shadow-[0_10px_22px_-6px_rgba(255,107,0,0.65)]">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold leading-none text-slate-900">
                20+ Years
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wide text-[#EA580C]">
                Of Experience
              </div>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#0052FF]/10 to-[#00C2FF]/15 p-3.5 ring-1 ring-[#0052FF]/20 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0052FF] to-[#00C2FF] text-white shadow-[0_10px_22px_-6px_rgba(0,82,255,0.65)]">
              <Building className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold leading-none text-slate-900">
                1,800+
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wide text-[#0052FF]">
                Installations
              </div>
            </div>
          </div>

          <div className="group flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#E91E63]/10 to-[#FF5C8D]/15 p-3.5 ring-1 ring-[#E91E63]/20 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E91E63] to-[#FF5C8D] text-white shadow-[0_10px_22px_-6px_rgba(233,30,99,0.65)]">
              <ThumbsUp className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-3xl font-extrabold leading-none text-slate-900">
                93%
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wide text-[#E91E63]">
                Positive Feedbacks
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 hidden justify-center sm:flex">
          <a
            href="#ai-visualizer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur hover:bg-white/30"
          >
            Scroll to explore AI Visualizer
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
