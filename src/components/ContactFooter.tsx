import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CalendarCheck,
  Send,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import {
  COMPANY_INFO,
  LIFT_CATEGORIES,
  WHATSAPP_SALES_URL,
  WHATSAPP_SUPPORT_URL,
} from '../data/lifts';

export const ContactFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [liftType, setLiftType] = useState('PVE Vacuum Elevators');
  const [floors, setFloors] = useState('G+1 (Duplex)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Celcius Systems, I would like to request a Site Visit!\n• Name: ${name}\n• Phone: ${phone}\n• City: ${city}\n• Lift Interest: ${liftType}\n• Floors: ${floors}${notes ? `\n• Notes: ${notes}` : ''}`;
    setSubmitted(true);
    window.open(
      `https://wa.me/919848127154?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <section id="contact" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E91E63] to-[#FF5C8D] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow">
              <CalendarCheck className="h-3.5 w-3.5" />
              Request a Free Site Visit
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Let’s Elevate Your{' '}
              <span className="bg-gradient-to-r from-[#FF6B00] via-[#E91E63] to-[#0052FF] bg-clip-text text-transparent">
                Dream Home
              </span>
            </h2>
            <p className="mt-3 text-base font-medium text-slate-600">
              Schedule a technical assessment across Hyderabad, Secunderabad, Telangana &amp;
              Andhra Pradesh — or reach us instantly on WhatsApp.
            </p>

            {/* Dual WhatsApp Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={WHATSAPP_SALES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] px-6 py-3 text-sm font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.7)] transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                WhatsApp Sales &amp; Quotes (+91 98484 48811)
              </a>
              <a
                href={WHATSAPP_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0052FF] to-[#00C2FF] px-6 py-3 text-sm font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(0,82,255,0.65)] transition-transform hover:scale-[1.03]"
              >
                <CalendarCheck className="h-4.5 w-4.5" />
                WhatsApp Support &amp; Site Visit (+91 98481 27154)
              </a>
            </div>
          </motion.div>

          {/* Inquiry Form + Contact Info & Map */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Site Visit Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-[2rem] p-6 sm:p-8 lg:col-span-6"
            >
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                Drop Us a Line
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Fill in your details and we’ll open WhatsApp directly with our site-visit engineer.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Reddy"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0052FF] focus:ring-4 focus:ring-[#0052FF]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0052FF] focus:ring-4 focus:ring-[#0052FF]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                      City / Area
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Hyderabad, Vijayawada, Vizag..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0052FF] focus:ring-4 focus:ring-[#0052FF]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                      Building Levels
                    </label>
                    <select
                      value={floors}
                      onChange={(e) => setFloors(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0052FF] focus:ring-4 focus:ring-[#0052FF]/15"
                    >
                      <option>G+1 (Duplex)</option>
                      <option>G+2 (3 Floors)</option>
                      <option>G+3 (4 Floors)</option>
                      <option>G+4 or More</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                    Preferred Lift Category
                  </label>
                  <select
                    value={liftType}
                    onChange={(e) => setLiftType(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0052FF] focus:ring-4 focus:ring-[#0052FF]/15"
                  >
                    {LIFT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name} ({c.priceRange})
                      </option>
                    ))}
                    <option value="Not Sure — Need Recommendation">
                      Not Sure — Need Recommendation
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                    Notes / Preferred Visit Date
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Existing bungalow retrofit or new villa construction? Tell us any details..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#0052FF] focus:ring-4 focus:ring-[#0052FF]/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E91E63] to-[#0052FF] px-6 py-3.5 text-sm font-extrabold text-white shadow-xl transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="h-4.5 w-4.5" />
                      Site Visit Ready on WhatsApp!
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Request Site Visit via WhatsApp
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Right: Address Details + Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="flex flex-col gap-5 lg:col-span-6"
            >
              <div className="glass-card space-y-4 rounded-[2rem] p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FF9E2C] text-white shadow">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-extrabold uppercase tracking-wide text-slate-900">
                      Showroom &amp; Office Address
                    </h4>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0052FF] to-[#00C2FF] text-white shadow">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-sm font-extrabold uppercase tracking-wide text-slate-900">
                      Direct Phones
                    </h4>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {COMPANY_INFO.phones.map((p) => (
                        <a
                          key={p.value}
                          href={p.href}
                          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800 transition-colors hover:bg-[#0052FF] hover:text-white"
                        >
                          {p.value}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E91E63] to-[#FF5C8D] text-white shadow">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-extrabold uppercase tracking-wide text-slate-900">
                      Email Addresses
                    </h4>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      {COMPANY_INFO.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="text-sm font-bold text-[#0052FF] hover:underline"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map for West Marredpally, Secunderabad */}
              <div className="glass-card overflow-hidden rounded-[2rem] p-2">
                <iframe
                  title="Celcius Systems Location — West Marredpally, Secunderabad"
                  src="https://maps.google.com/maps?q=Syndicate+Bank+Colony,+West+Marredpally,+Secunderabad,+Telangana+500026&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-64 w-full rounded-[1.5rem] border-0 bg-slate-100 sm:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex items-center justify-between px-3 pb-1.5 pt-2.5 text-xs">
                  <span className="font-bold text-slate-600">
                    West Marredpally, Secunderabad 500026
                  </span>
                  <a
                    href="https://maps.google.com/?q=Mahalaxmi+Enclave,+Syndicate+Bank+Colony,+West+Marredpally,+Secunderabad,+Telangana+500026"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-extrabold text-[#0052FF] hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vibrant Modern Footer */}
      <footer className="relative mt-8 overflow-hidden border-t border-slate-200/80 bg-white">
        {/* Top colorful gradient line echoing video palette */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#FF6B00] via-[#0052FF] via-50% via-[#E91E63] to-[#FFD54F]"
        />

        <div className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6 sm:pb-24 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand column */}
            <div>
              <img
                src="/assets/celcius-logo.png"
                alt="Celcius Systems Since 2005"
                className="h-11 w-auto object-contain"
              />
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                Authorized Distributors of <strong>PVE Vacuum Elevators (USA)</strong> across
                Telangana &amp; Andhra Pradesh. Elevating beautiful homes since 2005.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-900">
                Explore
              </h4>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-slate-600">
                <li>
                  <a href="#ai-visualizer" className="hover:text-[#FF6B00]">
                    AI Home Lift Visualizer
                  </a>
                </li>
                <li>
                  <a href="#catalog" className="hover:text-[#0052FF]">
                    Lift Collections
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#E91E63]">
                    Indicative Pricing
                  </a>
                </li>
                <li>
                  <a href="#brands" className="hover:text-[#D97706]">
                    Partner Brands
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#0052FF]">
                    About Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-900">
                Products
              </h4>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-slate-600">
                <li>Vacuum Elevator (PVE USA)</li>
                <li>Capsule Lift</li>
                <li>Square Home Lift / Cube Lift</li>
                <li>Hydraulic Home Lift</li>
                <li>Gem &amp; Home Elevators</li>
              </ul>
            </div>

            {/* Official Websites */}
            <div>
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-900">
                Our Portals
              </h4>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-slate-600">
                {COMPANY_INFO.websites.map((site) => (
                  <li key={site}>
                    <a
                      href={`https://${site}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#0052FF]"
                    >
                      <Globe className="h-3.5 w-3.5 text-[#0052FF]" />
                      {site}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs font-semibold text-slate-500 sm:flex-row sm:pr-56">
            <p>© {new Date().getFullYear()} Celcius Systems (Since 2005). All Rights Reserved.</p>
            <p>West Marredpally, Secunderabad, Telangana 500026 • GST: 36AERPK6675E1Z0</p>
          </div>
        </div>
      </footer>
    </>
  );
};
