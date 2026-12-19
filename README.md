# CELICUS-SYSTEMS

Vibrant, modern 3D-styled website for **Celcius Systems (Since 2005)** — Authorized Distributors of **PVE Vacuum Elevators (USA)** across Telangana & Andhra Pradesh.

## Features
- **Full-Bleed Scroll-Triggered Hero Video** with Play/Pause, Mute/Unmute controls, and floating 3D stats bar (20+ Years, 1,800+ Installations, 93% Positive Feedbacks)
- **AI Home Lift Visualizer (Powered by Gemini API)** with photo upload, mobile camera capture, sample Hyderabad duplex foyer demo, Before/After comparison slider, download & WhatsApp sharing, plus Instant Draft Placement fallback
- **Interactive 4-Theme 3D Lift Catalog** (Vacuum Orange, Capsule Blue, Square Crimson, Hydraulic Gold) with 14 models & perspective tilt-on-hover cards
- **Indicative Pricing, Partner Brands, About Us & Real Villa Showcase**
- **Dual WhatsApp Integration** (Sales & Quotes `+91 98484 48811` and Support & Site Visit `+91 98481 27154`), site-visit inquiry form, and West Marredpally Google Maps embed

## Local Development

```bash
npm install
cp .env.example .env
# Add your Gemini API key (Paid Tier required for Nano Banana image generation)
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Environment Variables
- `GEMINI_API_KEY` — Optional server-side Gemini API key used by the `/api/visualize` middleware. Users can also supply a key via the in-page **AI Key** settings modal.
