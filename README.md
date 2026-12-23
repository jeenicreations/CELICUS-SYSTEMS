# Celcius Systems

Mobile-first, ultra-smooth website for **Celcius Systems (Since 2005)** — Authorized Distributors of **PVE Vacuum Elevators (USA)** across Telangana & Andhra Pradesh.

## Highlights

- **Dark Editorial Aesthetic:** Built on the restrained charcoal, pale sage bone (`#dfe7e0`), vermilion (`#e0231c`), ember (`#ff5a3c`), and gold (`#c9a24a`) palette with subtle film grain, vignette, word-by-word masked reveals, and slide-in mobile navigation.
- **Zero-Hang Mobile Performance:** Tuned for `390×844` and modern smartphones — no heavy WebGL cloth simulations or multi-pass bloom. Uses full-bleed `hero-video.mp4` (`autoplay`, `muted`, `loop`, `playsinline`), lightweight ambient particles, a scroll-linked floating glass lift shaft parallax layer, and the `--vw` layout viewport overflow guard.
- **AI Home Lift Visualizer (`#visualizer`):**
  - Explicit **Camera** (`capture="environment"`) and **Gallery** upload buttons + one-tap **Sample Duplex Foyer**.
  - On-device offscreen `<canvas>` image compression (max `1024px`, JPEG `0.78`) using `URL.createObjectURL` and async decoding so high-res phone photos never hang the UI.
  - Horizontal thumb-friendly selector across 10 lift models (PVE Vacuum, Capsule, Square Home, and Hydraulic).
  - Server-side `/api/visualize-lift` endpoint powered by **`OPENAI_API_KEY`** (`gpt-image-1`, watermark-free). Gracefully falls back to a fast client-side placement draft composite with adjustment sliders if no key is configured.
  - Touch-friendly **Before / After** comparison slider, **Download**, and **Send Preview on WhatsApp**.
- **Chaptered Catalog & Pricing Atlas:** Key engineering strip, indicative pricing grid (6 tiers), 4 lift series cards, 6 global partner brands, and dual WhatsApp integration (`+91 98484 48811` Sales & Quotes, `+91 98481 27154` Support & Site Visit).

## Run Locally (With Watermark-Free AI Endpoint)

1. Copy `.env.example` to `.env` and set your OpenAI API key:
   ```bash
   cp .env.example .env
   ```
   ```env
   OPENAI_API_KEY=sk-...
   OPENAI_IMAGE_MODEL=gpt-image-1
   ```
2. Start the zero-dependency Node server (serves static files, Range-enabled MP4 streaming, and `/api/visualize-lift`):
   ```bash
   node server.mjs
   ```
3. Visit `http://127.0.0.1:4173/`.

## Static Preview Only

You can also serve `index.html` and `assets/` statically (e.g. GitHub Pages with `.nojekyll` or `python3 -m http.server 4173`). All assets use relative paths for zero 404s, and the AI Visualizer automatically runs in fast client-side draft mode when `/api/visualize-lift` is unavailable.

## Project Structure

```text
.
├── .gitignore
├── .nojekyll
├── .env.example
├── index.html          # Single-file mobile-first Celcius Systems site
├── server.mjs          # Zero-dep static + /api/visualize-lift (OpenAI) server
├── vite.config.ts      # Optional Vite dev/build config with /api/visualize-lift
├── PROMPT.md
├── README.md
└── assets/
    ├── celcius-logo.png
    ├── hero-poster.jpg
    ├── hero-video.mp4
    ├── sample-room-foyer.jpg
    ├── villa-installed-pve.jpg
    └── lifts/
```

## Contact

- **Address:** Flat No. 101 / 102, Mahalaxmi Enclave, Plot No. 78/79, Syndicate Bank Colony, West Marredpally, Secunderabad, Telangana 500026, India.
- **Sales & Quotes:** `+91 98484 48811`
- **Support & Site Visit:** `+91 98481 27154`
- **Phones:** `+91 98489 29560` | `040-40131475`
- **Email:** `celciushot@yahoo.com` | `celciussytems@gmail.com`

© 2026 Celcius Systems — All Rights Reserved
