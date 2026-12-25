# MERU ASTRO — Product 01 Engine Completion Report

**Status:** **Functional Local Engine & Integrated Frontend (Ready for Owner Review)**  
**Git Checkpoint (Pre-Engine UI):** `3dfb07e`

## Completed Deliverables
- **Python FastAPI Backend (`backend/`)**
  - Skyfield `1.55` + NASA JPL `DE440s` (`32.7 MB`, loaded locally in `backend/ephemeris_data/de440s.bsp`).
  - Documented Lahiri (Chitrapaksha) ayanamsa using IAU P03 precession polynomials (never a fixed offset).
  - Apparent geocentric planetary positions + speeds + retrograde status for Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn.
  - Mean (Meeus Eq. 47.7) and True (osculating `r × v`) Rahu & Ketu lunar nodes.
  - Sidereal Ascendant (Lagna) via `t.gast` and true obliquity.
  - D1 Rashi & D9 Navamsa divisional charts (Whole Sign houses), strictly invariant across South / North / East Indian layouts.
  - Instantaneous Panchanga (Vara, Tithi, Paksha, Nakshatra, Yoga, Karana) + Gana, Yoni, Nadi.
  - Source-documented 120-year Vimshottari Mahadasha & Antardasha engine validated across 20 hand-worked cases.
  - Structured traditional Vedic rule registry (`backend/app/rules/registry.py`).
  - GeoNames-derived birthplace search prioritizing Telangana & Andhra Pradesh with Telugu/Hindi regional names + historical IANA timezone resolution (`zoneinfo` + `tzdata`).
  - Privacy & security controls: POST-only sensitive birth details, zero PII in URLs, CORS restrictions, request-size limit (`64 KB`), sliding-window rate limiter (`60 req/min`).
- **Next.js Frontend Integration**
  - `BirthplaceAutocomplete.tsx` wired to `GET /api/v1/locations/search`.
  - `HoroscopeBirthForm.tsx` & `horoscope-client.ts` wired to `POST /api/v1/horoscope/calculate` with honest error states and **zero silent fallback to demo data**.
  - Report page & SVG charts updated to display live `DE440s` / `Lahiri` badges and withhold unverified Yoga/Dosha narrative predictions honestly.
- **Automated Testing:** **44 / 44 Pytest checks passed** in 3.74s.

## Local Development URLs
- **Frontend:** http://localhost:3000
- **Backend API:** http://127.0.0.1:8001 (port 8000 was already occupied on this machine)
- **OpenAPI Docs:** http://127.0.0.1:8001/docs

## Next Steps (Pending Owner Approval)
1. Cross-verify planetary longitudes, Lagna, and Dasha transition instants across 50+ charts against Jagannatha Hora / published Rashtriya Panchanga.
2. Add local sunrise calculation for exact sunrise-to-sunrise Vedic Vara and full Panchanga transition end times.
3. Load full GeoNames India village dataset into SQLite FTS5 for village-level coverage.
4. Implement native-reviewed Telugu/Hindi narrative rule templates once rules are verified.
