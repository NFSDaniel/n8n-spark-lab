# Automatizări AI pentru Agenți Imobiliari

[![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white&style=flat-square)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square)](https://tailwindcss.com)

A conversion-focused, single-page landing site (in Romanian) for a done-for-you **AI automation service for real-estate agents**. The page explains the offer, presents four automation use cases, lets visitors estimate how much manual work costs them with an interactive ROI calculator, answers common questions and routes them to a free 15-minute call or WhatsApp.

## Page flow

The page is composed of sections from `src/pages/Index.tsx`, in this order:

| Section | Component | Purpose |
| --- | --- | --- |
| Navbar | `Navbar.tsx` | Sticky navigation (`Soluții`, `Portofoliu`, `Prețuri`, `FAQ`) and call CTA |
| Hero | `Hero.tsx` | Headline, primary CTA, demo link and trust signals |
| Metrics | `MetricsCards.tsx` | Three headline numbers (`50+`, `10-20h`, `24/7`) |
| Tech marquee | `LogoCloud.tsx` | Scrolling strip of technologies (n8n, OpenAI, Make, Meta API, Twilio, Stripe) |
| Problem | `ProblemSection.tsx` | The daily friction the service addresses |
| About | `AboutMe.tsx` | Personal story, photo and quick facts |
| Services | `Services.tsx` | Four automation offerings |
| Portfolio | `Portfolio.tsx` | Four case studies with an expandable details modal |
| ROI calculator | `ROICalculator.tsx` | Interactive savings estimator |
| Validation | `Testimonials.tsx` | Transparency note and founding-client offer |
| Process | `HowItWorks.tsx` | Three steps: diagnosis, prescription, implementation & support |
| Pricing | `Pricing.tsx` | Value-based pricing philosophy and reference range |
| FAQ | `FAQ.tsx` | Five-question accordion |
| Final CTA + Footer | `FinalCTA.tsx`, `Footer.tsx` | Closing call to action and footer links |
| Overlays | `WhatsAppButton.tsx`, `MobileStickyBar.tsx`, `CalendlyModal.tsx`, `VideoModal.tsx` | Floating WhatsApp CTA, mobile sticky CTA, booking and demo-video modals |

`PainPoints.tsx` is present in the repository but is not mounted in `Index.tsx`.

## Features

- **Clear service presentation** — automation solutions for Instagram DMs, OLX/Storia property scrapers, WhatsApp viewing reminders and Google Reviews collection.
- **Interactive ROI calculator** — sliders for hours lost per day (1–8h) and hourly value (€10–€100); shows estimated yearly loss and the savings from automation, with animated count-up numbers.
- **Case-study modal** — each portfolio item opens a detailed challenge / tools / outcome view.
- **Conversion-focused CTAs** — primary call buttons, a floating WhatsApp button, a sticky mobile bar and pre-filled WhatsApp messages.
- **Booking and video modals** — ready-to-wire placeholders for Calendly and a YouTube/Loom demo.
- **Motion** — scroll-triggered fade-in animations via an `IntersectionObserver` hook (`useFadeIn`) and a CSS marquee.
- **Responsive** — mobile-first layout with a dedicated mobile call bar.
- **Deployment-ready** — multi-stage `Dockerfile` and an `nginx.conf` with SPA fallback.

## Tech stack

- **Framework:** React 18, TypeScript, Vite 5 (SWC)
- **Styling:** Tailwind CSS 3, shadcn/ui + Radix UI primitives, `tailwindcss-animate`, `@tailwindcss/typography`
- **Routing & UI utilities:** React Router 6, Lucide icons, Sonner toasts
- **Tooling:** ESLint, Vitest + Testing Library, Playwright config
- **Runtime in production:** nginx (Alpine)

## Getting started

**Requirements:** Node.js 20+ (the Docker build uses `node:20-alpine`) and npm.

```bash
npm ci
npm run dev        # opens http://localhost:8080
```

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port 8080 and open the browser |
| `npm run build` | Production build into `dist/` |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |

## Customization guide

All page copy is co-located with its section in `src/components/landing/`.

| What to change | Where |
| --- | --- |
| Services, titles and descriptions | `Services.tsx` (`services` array) |
| Portfolio cases, results and tools | `Portfolio.tsx` (`projects` array) |
| Pricing philosophy and reference range | `Pricing.tsx` |
| FAQ questions and answers | `FAQ.tsx` (`faqs` array) |
| Process steps | `HowItWorks.tsx` (`steps` array) |
| Metrics and headline numbers | `MetricsCards.tsx`, `Hero.tsx` |
| About text, photo and facts | `AboutMe.tsx`, `public/images/daniel.jpg` |
| ROI assumptions | `ROICalculator.tsx` (slider ranges and the `0.85` savings factor) |
| WhatsApp links | `WhatsAppButton.tsx`, `FinalCTA.tsx`, `MobileStickyBar.tsx`, `Footer.tsx` currently use `https://wa.me/?text=...`; replace with `https://wa.me/<phone-number>?text=...` |
| Booking embed | `CalendlyModal.tsx` (currently a placeholder) |
| Demo video | `VideoModal.tsx` (currently a placeholder) |
| Page title, description and Open Graph image | `index.html` (still has starter metadata and a Lovable OG image) |

## Project structure

```text
.
├── public/
│   ├── images/daniel.jpg       # About section photo
│   └── robots.txt
├── src/
│   ├── App.tsx                 # router, query client, toasters, tooltip provider
│   ├── main.tsx                # React entry point
│   ├── index.css               # Tailwind layers and design tokens
│   ├── pages/
│   │   ├── Index.tsx           # landing page composition and modal state
│   │   └── NotFound.tsx        # 404 route
│   ├── components/
│   │   ├── landing/            # one component per section (see page flow)
│   │   └── ui/                 # shadcn/ui primitives
│   ├── hooks/                  # useFadeIn, use-mobile, use-toast
│   └── lib/utils.ts            # cn() class helper
├── Dockerfile                  # multi-stage Node build → nginx
├── nginx.conf                  # SPA fallback config
├── tailwind.config.ts
├── vite.config.ts
├── vitest.config.ts
└── playwright.config.ts
```

No environment variables are required.

## Deployment

**Docker (recommended):**

```bash
docker build -t automatizari-ai-imobiliare .
docker run --rm -p 8080:80 automatizari-ai-imobiliare
```

The container serves the built `dist/` through nginx on port 80, with `try_files ... /index.html` for client-side routing.

**Static hosting:** run `npm run build` and serve the `dist/` folder from any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, nginx).

## Notes & known limitations

- **Marketing copy vs. real data.** The portfolio case studies and headline metrics (`50+` automations, `10-20h` saved, specific results such as `3x` more viewings or `40%` fewer no-shows) are illustrative marketing claims. Replace them with verified client data before using the site commercially.
- **Placeholders still to wire up.** `CalendlyModal.tsx`, `VideoModal.tsx`, `index.html` metadata/OG image and the WhatsApp links (no phone number yet).
- **Stale age/positioning text.** `AboutMe.tsx` and `index.html` still say "16 ani" / "16-year-old" and the title says "n8n Automation Expert", while the rest of the page positions the offer as AI automation for real-estate agents. Update these before going live.
- **Tests.** Only a placeholder smoke test (`src/test/example.test.ts`) exists; there are no tests for page content or components yet.
- **Lint.** `npm run lint` currently reports pre-existing errors in shadcn/ui template files (`src/components/ui/textarea.tsx`, `tailwind.config.ts`). The production build and tests pass.
- **No backend.** The landing page has no forms and makes no API calls; contact happens through the WhatsApp links and the booking modal.
