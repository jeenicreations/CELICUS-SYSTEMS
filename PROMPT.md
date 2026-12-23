# Build Prompt — Celcius Systems

Create a mobile-first, ultra-smooth single-page website for **Celcius Systems (Since 2005)** — Authorized Distributors of **PVE Vacuum Elevators (USA)** across Telangana and Andhra Pradesh.

## Aesthetic & Design System

Preserve the restrained dark editorial grammar and exact CSS tokens:
- `--ink: #05070a` (page black)
- `--ink-2: #0a0e12` (raised black)
- `--bone: #dfe7e0` (pale sage white display text)
- `--bone-dim: #aab4ad`
- `--muted: #78837c`
- `--vermilion: #e0231c` (active underlines, chapter dots, primary CTAs)
- `--ember: #ff5a3c` (hover & glow accents)
- `--gold: #c9a24a` (luxury trim)
- `--line: rgba(223,231,224,.13)`
- `--line-soft: rgba(223,231,224,.07)`
- Subtle `#grain` overlay, radial `#vignette`, `.word-reveal` masked display headlines, and slide-in mobile `.nav-links` drawer using the `--vw` layout viewport fix.

## Mobile-First Performance Constraints

- Optimize strictly for 390×844 and similar mobile web viewports.
- Avoid heavy WebGL cloth simulations or multi-pass bloom pipelines.
- Use a lightweight ambient 2D particle canvas + GPU-composited CSS parallax glass lift silhouette that glides vertically on scroll.
- Keep minimum `48px` touch targets on all buttons, lift model chips, Camera/Gallery triggers, and WhatsApp CTAs.
- Include a sticky `#05070a/90` backdrop-blur bottom action bar on mobile: **Scan Home**, **WA Sales**, and **WA Support**.
- Honor `prefers-reduced-motion: reduce`.

## Sections

1. **Hero:** Full-bleed looping `assets/hero-video.mp4` (`autoplay`, `muted`, `loop`, `playsinline`) graded with dark vignette, film grain, and vermilion glow; Celcius Systems logo top-left; Play/Pause & Mute/Unmute controls; headline *"Elevating modern homes with quiet precision."*; 4-item chapter index (`01` Vacuum Elevators, `02` Capsule Lifts, `03` Square Home Lifts, `04` Hydraulic Lifts).
2. **Chapter 01 — Celcius Systems:** Story since 2005, real duplex villa photo (`assets/villa-installed-pve.jpg`), and key figures (`20+` Years, `1,800+` Installations, `93%` Positive Feedbacks, `TS & AP` Authorized PVE).
3. **Chapter 02 — Scan Your Home (AI Visualizer):** Side-by-side **Camera** (`capture="environment"`) and **Gallery** upload buttons, offscreen canvas compression (max `1024px`, JPEG `0.78`), horizontal thumb-friendly selector with 10 lift models, server-side `/api/visualize-lift` using `OPENAI_API_KEY` (watermark-free) with graceful local placement draft fallback, vermilion progress bar, touch-friendly Before/After slider, Download, and WhatsApp preview sharing.
4. **Chapter 02.5 — Key Engineering:** No Pit & Head Room · Single Phase Operation · No Civil Shaft · Existing & New Bungalows · Duplex Apartments.
5. **Chapter 03 — Indicative Pricing Atlas:** Editorial `.cur` / `.les` plate grid with all 6 indicative pricing tiers and customization disclaimer.
6. **Chapter 04 — Collection & Partner Brands:** 4 lift series cards linking straight into the visualizer + PVE (USA), DomusLift / IGV (Italy), Star Lift (Dubai), Stiltz Home Lifts (UK), Graand Prix, and Lifting Italia.
7. **Chapter 05 — Contact & Footer:** Dual WhatsApp buttons (**Sales & Quotes** `+91 98484 48811`, **Support & Site Visit** `+91 98481 27154`), West Marredpally showroom address, all 4 phone numbers, both email addresses, Google Maps link, site-visit form, and `© 2026 Celcius Systems — All Rights Reserved`.
