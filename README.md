# meruastro — Free Horoscope & Complete Kundali Report

Frontend UI/UX application for **MERU ASTRO (Product 01)**, built with Next.js App Router, TypeScript, Tailwind CSS v4, React Hook Form, Zod, Lucide icons, and custom SVG illustrations.

> **Frontend Preview Notice:** This release implements the complete end-to-end UI/UX customer journey. Birth details you enter remain locally in your browser session (never sent to external servers or placed in URLs). Astrological placements, Panchanga, Dasha timelines, and interpretive cards use clearly labeled demonstration data until the Python FastAPI astrology engine is connected.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + centralized CSS design tokens (`src/styles/tokens.css`)
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Icons:** `lucide-react` + original SVG logo, celestial artwork, and vector Kundali charts
- **Fonts:** `Playfair Display`, `Plus Jakarta Sans`, `Noto Sans Telugu`, `Noto Sans Devanagari` (via `next/font/google`)
- **i18n:** Dictionary-based architecture supporting English (`en`), Telugu (`te`), and Hindi (`hi`)

## Project Structure

```text
src/
  app/
    page.tsx                  # Homepage with hero & embedded horoscope form
    horoscope/result/page.tsx # Complete Kundali report preview & print view
    layout.tsx                # Fonts, metadata, HoroscopeProvider
    globals.css               # Tailwind v4 theme, animations, A4 print CSS
    icon.svg                  # Mount Meru + orbit + rising sun favicon
  components/
    brand/                    # BrandLogo
    layout/                   # SiteHeader, SiteFooter, LanguageSelector, HoroscopeHero, HomeSections
    horoscope-form/           # HoroscopeBirthForm, CountrySelector, BirthplaceAutocomplete, BirthDateInput, BirthTimeInput, GenderSelector
    horoscope-report/         # ReportHeader, BirthProfileCard, ReportNavigation, DownloadReportButton, PrintCoverPage
    kundali-charts/           # KundaliChart (South/North/East SVG), ChartStyleSelector
    report-sections/          # PlanetaryTable, PanchangaCard, DashaTimeline, InterpretationCard
    ui/                       # SelectionTile, PrimaryButton, LoadingState, UncertaintyNotice, ErrorState, EmptyState
  data/
    locations.ts              # Curated demo birthplace directory
    demo-horoscope.ts         # Clearly labeled demo report builder
  lib/
    api/horoscope-client.ts   # Future FastAPI engine & PDF contract
    context/horoscope-context.tsx
    i18n/index.ts
    validation/birth-details-schema.ts
  messages/
    en.json, te.json, hi.json
  styles/
    tokens.css
  types/
    birth-details.ts, horoscope-report.ts
docs/
  UI_BLUEPRINT.md
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start local development server
- `npm run build` — Create production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint

## Complete Customer Journey

1. Open `/` and enter your birth details in the embedded form (supports unknown birth time without fabricating a time).
2. Choose your report language (`English`, `తెలుగు`, `हिन्दी`) and Kundali chart style (`South Indian`, `North Indian`, `East Indian`).
3. Click **Reveal My Horoscope →** to view the celestial preview loading state and open `/horoscope/result`.
4. Navigate all 10 report sections via the sticky left table of contents (desktop) or horizontally scrollable tabs (mobile).
5. Switch chart styles live, expand Panchanga and Dasha cards, edit birth details, or click **Download PDF** to print/save an A4 portrait report with cover page.
