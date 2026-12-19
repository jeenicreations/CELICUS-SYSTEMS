import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Check,
  ArrowUpRight,
  Layers,
  Zap,
  Box,
  Home,
  Building2,
  IndianRupee,
  MessageCircle,
  Info,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  INDICATIVE_PRICING,
  KEY_FEATURES,
  LIFT_CATEGORIES,
  LIFT_MODELS,
  type LiftCategoryId,
  WHATSAPP_SALES_URL,
} from '../data/lifts';
import { TiltCard } from './TiltCard';

interface LiftCatalogProps {
  onVisualizeLift: (liftId: string) => void;
}

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  Layers: <Layers className="h-6 w-6" />,
  Zap: <Zap className="h-6 w-6" />,
  Box: <Box className="h-6 w-6" />,
  Home: <Home className="h-6 w-6" />,
  Building2: <Building2 className="h-6 w-6" />,
};

export const LiftCatalog: React.FC<LiftCatalogProps> = ({ onVisualizeLift }) => {
  const [activeTab, setActiveTab] = useState<LiftCategoryId>('vacuum');
  const activeMeta = CATEGORY_MAP[activeTab];
  const activeModels = LIFT_MODELS.filter((m) => m.category === activeTab);
  const heroLift = activeModels[0];

  return (
    <>
      {/* SECTION 4A: Interactive 3D Podium Showcase & Catalog */}
      <section id="catalog" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow">
              Signature 3D Collection
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Explore Our Four Iconic{' '}
              <span
                className="bg-clip-text text-transparent transition-all duration-300"
                style={{ backgroundImage: activeMeta.gradient }}
              >
                Lift Collections
              </span>
            </h2>
            <p className="mt-3 text-base font-medium text-slate-600 sm:text-lg">
              Crafted with the exact vibrant engineering elegance featured in our showcase video.
              Click any model to test it in your own home!
            </p>
          </motion.div>

          {/* 4 Colorful Category Tabs matching video_1.mp4 */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {LIFT_CATEGORIES.map((cat) => {
              const active = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  style={
                    active
                      ? {
                          background: cat.gradient,
                          boxShadow: `0 14px 30px -8px ${cat.podiumShadow}`,
                        }
                      : undefined
                  }
                  className={`rounded-full px-5 py-3 text-xs font-extrabold uppercase tracking-wide transition-all duration-300 sm:text-sm cursor-pointer ${
                    active
                      ? 'scale-[1.04] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-slate-300'
                  }`}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>

          {/* Vibrant Full-Width 3D Podium Hero Card (matching video aesthetic) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              style={{
                background: activeMeta.gradient,
                boxShadow: `0 32px 70px -20px ${activeMeta.podiumShadow}`,
              }}
              className="podium-arch relative mt-8 overflow-hidden rounded-[2.5rem] p-6 text-white sm:p-10 lg:p-12"
            >
              {/* Soft inner floor horizon band */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/15 to-transparent"
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Left Copy */}
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest backdrop-blur">
                    ▲ Home Elevators
                  </div>
                  <h3 className="font-condensed mt-3 text-5xl font-extrabold uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-7xl">
                    {activeMeta.name}
                  </h3>
                  <p className="mt-3 font-display text-xl font-bold text-white/95 sm:text-2xl">
                    “{activeMeta.tagline}”
                  </p>
                  <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-white/90 sm:text-base">
                    {activeMeta.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeMeta.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onVisualizeLift(heroLift.id)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-slate-900 shadow-xl transition-transform hover:scale-[1.04] cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-[#FF6B00]" />
                      Try In AI Visualizer
                    </button>
                    <span className="rounded-full border border-white/50 bg-white/15 px-4 py-2.5 text-sm font-extrabold backdrop-blur">
                      Starts {activeMeta.priceRange}
                    </span>
                  </div>
                </div>

                {/* Right 3D Podium Showcase */}
                <div className="relative flex flex-col items-center justify-end lg:col-span-5">
                  <div className="relative flex w-full max-w-[340px] flex-col items-center">
                    {/* Lift Render floating cleanly above glowing podium */}
                    <motion.div
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.55 }}
                      className="relative z-10 flex h-[320px] items-end justify-center sm:h-[370px]"
                    >
                      <img
                        src={heroLift.image}
                        alt={heroLift.name}
                        className="h-full w-auto rounded-2xl bg-white/95 object-contain p-2 shadow-[0_24px_50px_-10px_rgba(15,23,42,0.45)] ring-4 ring-white/70"
                      />
                    </motion.div>

                    {/* 3D Podium Disc */}
                    <div
                      aria-hidden="true"
                      className="podium-disc -mt-5 h-16 w-[92%] sm:h-20"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive 3D Tilt Model Cards Grid for Active Category */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeModels.map((lift, idx) => (
              <motion.div
                key={lift.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <TiltCard className="glass-card group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/80">
                  {/* Top gradient accent strip */}
                  <div
                    className="h-2 w-full"
                    style={{ background: activeMeta.gradient }}
                  />
                  {/* Product Visual Stage */}
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100/80 p-4">
                    <span
                      className="absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow"
                      style={{ background: activeMeta.gradient }}
                    >
                      {lift.capacity}
                    </span>
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-sm ring-1 ring-slate-200/70">
                      {lift.floors}
                    </span>
                    <img
                      src={lift.image}
                      alt={lift.name}
                      className="lift-blend-white h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-lg font-extrabold text-slate-900">
                      {lift.name}
                    </h4>
                    <p
                      className="mt-0.5 text-xs font-bold"
                      style={{ color: activeMeta.accentHex }}
                    >
                      {lift.colorFinish}
                    </p>
                    <p className="mt-2.5 flex-1 text-sm font-medium leading-relaxed text-slate-600">
                      {lift.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-400">
                          Indicative Price
                        </span>
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {lift.priceHint}*
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onVisualizeLift(lift.id)}
                        style={{ background: activeMeta.gradient }}
                        className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-md transition-transform hover:scale-105 cursor-pointer"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        See In Home
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4B: Key Features Strip with 3D Icons */}
      <section className="relative py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {KEY_FEATURES.map((feat, idx) => (
              <motion.div
                key={feat.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard
                  maxTilt={10}
                  className="glass-card flex h-full flex-col rounded-3xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feat.gradient} text-white shadow-lg`}
                    >
                      {FEATURE_ICONS[feat.icon]}
                    </div>
                    <span className="font-display text-2xl font-extrabold text-slate-200">
                      {feat.number}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-extrabold text-slate-900">
                    {feat.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600">
                    {feat.subtitle}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4C: Indicative Pricing Section */}
      <section id="pricing" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FFD54F] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-900 shadow">
              <IndianRupee className="h-3.5 w-3.5" />
              Transparent Catalog Guide
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Indicative Home Lift{' '}
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#F59E0B] bg-clip-text text-transparent">
                Pricing
              </span>
            </h2>
            <p className="mt-3 text-base font-medium text-slate-600">
              Explore starting investment ranges across our most popular residential models.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDICATIVE_PRICING.map((item, idx) => {
              const cat = CATEGORY_MAP[item.category];
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <TiltCard
                    maxTilt={6}
                    className={`glass-card flex h-full flex-col rounded-[2rem] p-6 ${
                      item.popular ? 'ring-2 ring-[#FF6B00]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white"
                        style={{ background: cat.gradient }}
                      >
                        {cat.shortName}
                      </span>
                      {item.popular && (
                        <span className="rounded-full bg-[#FF6B00]/12 px-2.5 py-1 text-[10px] font-extrabold uppercase text-[#EA580C]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-4 text-lg font-extrabold leading-snug text-slate-900">
                      {item.name}
                    </h3>
                    <p className="mt-1 flex-1 text-xs font-medium text-slate-500">
                      {item.spec}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <div className="font-display text-2xl font-extrabold text-slate-900">
                        {item.price}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-400">
                        {item.unit} (approx.)
                      </div>
                    </div>

                    <a
                      href={`${WHATSAPP_SALES_URL}%20Interested%20in%3A%20${encodeURIComponent(item.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white transition-all hover:bg-[#0052FF]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Get Exact Quote
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs font-semibold text-slate-500">
            <Info className="h-4 w-4 shrink-0 text-[#0052FF]" />
            <span>
              Actual quotes vary by floor count, shaft/glass finish, and customization. Contact
              our Secunderabad showroom for a free site evaluation.
            </span>
          </div>
        </div>
      </section>
    </>
  );
};
