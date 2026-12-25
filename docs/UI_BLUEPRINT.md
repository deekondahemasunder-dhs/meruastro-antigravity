# MERU ASTRO — Master UI/UX Development Blueprint

## Product 01: Free Horoscope & Complete Kundali Report

- **Brand Name:** MERU ASTRO (`meruastro`)
- **Tagline:** Ancient Wisdom. Modern Intelligence.
- **Design Direction:** Luxury Minimal Cosmic Peach (light default theme)
- **Scope:** Frontend UI/UX prototype for Product 01 (Free Personalized Horoscope & Complete Kundali Report)

## Customer Journey

`Homepage → Enter Birth Details → Generate Horoscope → Complete Kundali Report → Download Report`

- The homepage immediately displays the complete birth-details form without requiring navigation, registration, or payment.
- Entered personal birth details stay in local client state (`sessionStorage` + React Context) and are never placed in URL query strings or transmitted to third-party services.
- All planetary placements, Panchanga values, Dasha timelines, Yogas/Doshas, and interpretive cards are clearly labeled as **frontend demonstration data** pending integration with the future Python FastAPI astrology calculation engine.

## Design Tokens (`src/styles/tokens.css`)

| Token | Value | Usage |
| --- | --- | --- |
| `--primary` | `#E94B29` | Solar Orange accents & icons |
| `--primary-hover` | `#C73519` | Hover CTA state |
| `--primary-deep` | `#B52E14` | Accessible orange text on light/peach surfaces |
| `--peach` | `#F8E0CE` | Soft cosmic radial glow |
| `--peach-soft` | `#FDF3EB` | Subtle tinted containers |
| `--background` | `#FAF7F2` | Warm ivory page canvas |
| `--foreground` | `#282420` | Espresso Black primary typography |
| `--champagne` | `#D39A6E` | Chart grid lines & fine celestial orbits |
| `--surface` | `#FFFFFF` | Cards, header, dropdowns |
| `--muted` | `#6E5F54` | Secondary body & label text |
| `--border` | `#E4DDD5` | Warm neutral dividers |
| `--selected` | `#FFF1E8` | Selected tiles, chart cards, active nav |
| `--input-background` | `#FCFBF9` | Form input fill |
| `--primary-gradient` | `linear-gradient(110deg, #E63B1E, #F76B32)` | Primary CTA |

## Typography

- **Editorial Headings:** `Playfair Display`
- **Body, Forms, Buttons:** `Plus Jakarta Sans`
- **Telugu:** `Noto Sans Telugu`
- **Hindi:** `Noto Sans Devanagari`

## Report Sections (`/horoscope/result`)

1. Overview (6 key birth profile cards + preview mode notice)
2. Janma Vivaraalu (two-column birth profile table)
3. Kundali Charts (D1 Rashi & D9 Navamsa vector SVG charts; South, North, East Indian style switcher)
4. Planetary Positions (responsive desktop table + mobile card layout)
5. Panchanga Details (5 expandable cards: Vara, Tithi, Nakshatra, Yoga, Karana)
6. Vimshottari Dasha (interactive timeline with progress bar and expandable Antardasha periods)
7. Personality Analysis (editorial reflection cards)
8. Yogas and Doshas (neutral, non-alarming cards with conditions, exceptions & source framework)
9. Traditional Life Interpretations (7 structured life-area slots)
10. Download Report (A4 portrait print/Save as PDF with dedicated cover page & methodology)

## Future Backend Integration Contract

- Location autocomplete (`src/data/locations.ts`) is prepared for replacement by a global geocoding + historical timezone endpoint.
- Report preview generation (`src/lib/api/horoscope-client.ts`) defines the contract for connecting to the Python FastAPI astrology engine (`NEXT_PUBLIC_ASTRO_ENGINE_URL`) and future server-generated PDFs.
