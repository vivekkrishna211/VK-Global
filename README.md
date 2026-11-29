# V K Global — Corporate Website

Official corporate website for **V K Global**, a specialized Data Processing, Market Research, and Analytics consultancy founded by **Mohana Krishnan**.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Routing:** React Router v7 (`react-router-dom`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Interactions:** Framer Motion 14
- **Icons:** Lucide React
- **Typography:** Inter, Plus Jakarta Sans, Manrope, Playfair Display, Instrument Serif

## Design System

- **Palette:** Deep Navy (`#172C45`), Soft Navy (`#1F3A5A`), Steel Blue (`#647A91`), Mist (`#F7F8FA`), Hairline Border (`#E2E6EA`), Warm Bronze (`#A88C68` / `#C8B296`), White (`#FFFFFF`).
- **Editorial Typography:** Bold geometric sans headings paired with warm champagne italic serif accents.
- **Aesthetic:** Clean corporate B2B consultancy, high-trust hierarchy, responsive across all viewports.

## Site Structure & Routes

- `/` — **Home:** Hero with flowing wave mesh SVG, experience metrics bar, founder intro, services overview, 6-pillar value proposition, 34-market featured study, technical foundation, and 6-step process.
- `/about` — **About Us:** Consultancy practice overview, founder profile card with monogram and quote badge, vision & mission cards, core capabilities cloud, and professional associations.
- `/services` — **Services:** 6 core service pillars + 6-step engagement approach.
- `/services/:slug` — **Service Detail:** Deep-dive workflow, deliverables, and specifications for each service.
- `/expertise` — **Expertise:** 7-discipline technical and operational matrix (SPSS, Quantum, data weighting, quality control).
- `/portfolio` — **Portfolio:** Category filter tabs, flagship 34-market integration study with dotted world map SVG, and structured documented case studies.
- `/portfolio/:slug` — **Case Study Detail:** Comprehensive project breakdown (background, challenges, methodology timeline, verified outcomes).
- `/experience` — **Experience:** Career timeline and associations (Toluna, WNS Global Services, MarketTools Research, IMRB International), leadership capabilities, target industries grid, client testimonials, and 10-question accordion FAQ.
- `/contact` — **Contact Us:** Direct channels, Company Profile & sanitized CV downloads, and 9-field project enquiry form with file dropzone.
- `/privacy-policy` & `/terms` — **Legal:** Privacy policy and terms of service.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm / yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Runs the development server on `http://localhost:5173`.

### Production Build

```bash
npm run build
```

Compiles TypeScript and bundles production assets into `dist/`.

### Preview Build

```bash
npm run preview
```
