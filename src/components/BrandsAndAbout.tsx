import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Wrench, GraduationCap, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, PARTNER_BRANDS } from '../data/lifts';
import { TiltCard } from './TiltCard';

export const BrandsAndAbout: React.FC = () => {
  return (
    <>
      {/* SECTION 5A: Partner Brands */}
      <section id="brands" className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0052FF] to-[#00C2FF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow">
              <Globe className="h-3.5 w-3.5" />
              Global Elevator Engineering
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              International{' '}
              <span className="bg-gradient-to-r from-[#0052FF] to-[#E91E63] bg-clip-text text-transparent">
                Partner Brands
              </span>
            </h2>
            <p className="mt-3 text-base font-medium text-slate-600">
              Bringing world-class vertical mobility brands from the USA, Italy, Dubai, and the UK
              directly to Telangana &amp; Andhra Pradesh.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_BRANDS.map((brand, idx) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <TiltCard
                  maxTilt={7}
                  className="glass-card flex h-full items-center gap-4 rounded-3xl p-5"
                >
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${brand.accent} font-display text-lg font-extrabold text-white shadow-lg`}
                  >
                    {brand.name.slice(0, 3).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                      {brand.badge}
                    </span>
                    <h3 className="font-display mt-1 text-xl font-extrabold text-slate-900">
                      {brand.name}
                    </h3>
                    <p className="text-xs font-semibold leading-snug text-slate-500">
                      {brand.subtitle} • <span className="text-slate-700">{brand.origin}</span>
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5B: About Us & Real Villa Installation */}
      <section id="about" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Real Installed Villa Showcase */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="relative lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-white bg-white shadow-[0_32px_70px_-20px_rgba(15,23,42,0.28)]">
                <img
                  src="/assets/villa-installed-pve.jpg"
                  alt="PVE Vacuum Elevator installed in a luxury duplex villa by Celcius Systems"
                  className="h-[460px] w-full object-cover sm:h-[520px]"
                  loading="lazy"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-slate-950/70 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFD54F]">
                        Real Installation
                      </div>
                      <div className="font-display text-sm font-extrabold">
                        PVE Classic White/Gold • Duplex Villa
                      </div>
                    </div>
                    <span className="rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] px-3 py-1 text-[10px] font-extrabold">
                      Zero Pit
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating heritage badge */}
              <div className="absolute -right-3 -top-4 rounded-3xl bg-gradient-to-br from-[#FF6B00] to-[#E91E63] px-5 py-3 text-white shadow-xl sm:-right-6">
                <div className="font-display text-2xl font-extrabold leading-none">Since 2005</div>
                <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-white/90">
                  20+ Years Trusted
                </div>
              </div>
            </motion.div>

            {/* Right Story & End-to-End Service */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00]/12 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                <ShieldCheck className="h-3.5 w-3.5" />
                About Celcius Systems
              </span>

              <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Authorized PVE Distributors for{' '}
                <span className="bg-gradient-to-r from-[#FF6B00] to-[#0052FF] bg-clip-text text-transparent">
                  Telangana &amp; Andhra Pradesh
                </span>
              </h2>

              <p className="mt-4 text-base font-medium leading-relaxed text-slate-600">
                Founded in <strong>2005</strong> in Secunderabad by{' '}
                <strong>{COMPANY_INFO.proprietor}</strong>, Celcius Systems delivers world-class
                Home Lifts, Hydraulic Lifts, and Pneumatic Vacuum Elevators that elevate both home
                aesthetics and everyday comfort. We are your one-stop partner committed to seamless
                after-sales service across more than <strong>1,800+ installations</strong>.
              </p>

              {/* 3 End-to-End Pillars */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] text-white shadow">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-3 text-sm font-extrabold text-slate-900">
                    Installation &amp; Erection
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Precision site assessment &amp; factory-trained assembly team.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00C2FF] text-white shadow">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-3 text-sm font-extrabold text-slate-900">
                    Operational Training
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Complete family &amp; safety walkthrough upon handover.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#E91E63] to-[#FF5C8D] text-white shadow">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-3 text-sm font-extrabold text-slate-900">
                    After-Sales Maintenance
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Responsive preventive care &amp; dedicated local support.
                  </p>
                </div>
              </div>

              {/* Statutory Trust Badges */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COMPANY_INFO.statutory.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3"
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      {item.label}
                    </div>
                    <div className="mt-0.5 break-all text-xs font-extrabold text-slate-800 sm:text-sm">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
