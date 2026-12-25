# MERU ASTRO — Calculation Engine Validation Report

**Test Command:** `backend/.venv/Scripts/python.exe -m pytest -v`  
**Result:** **44 passed, 0 failed, 1 deprecation warning** (3.74s)

## Summary of Automated Verification

| Test Module | Count | Status | What Was Verified |
| --- | --- | --- | --- |
| `tests/test_astronomy.py` | 7 | PASSED | Lahiri ayanamsa J2000.0 & 2025 progression, DE440s J2000 Sun apparent longitude, Rahu–Ketu exact 180° opposition (Mean & True), sunrise Ascendant sanity check (Hyderabad 1995-08-14), Rashi/Nakshatra/Pada/D9 boundaries, Purnima & Amavasya Tithi transitions |
| `tests/test_vimshottari.py` | 21 | PASSED | 20 independently hand-worked reference cases across all 9 lords + full 120-year cycle & Antardasha sum check |
| `tests/test_locations_timezones.py` | 10 | PASSED | Telangana/AP search priority, Telugu script search (`విజయవాడ`), alternate names (`Vizag`), IST (`UTC+05:30`), India WWII War Time (`UTC+06:30`), US DST spring-forward rejection, US DST fall-back ambiguity flag, unknown birth time handling, leap years, pre-1900 & future date rejection |
| `tests/test_api.py` | 6 | PASSED | `/api/v1/health`, `/api/v1/locations/search`, `/api/v1/methodology`, live `/api/v1/horoscope/calculate`, chart-style invariance (South vs North), unknown birth time withholding Lagna, future date HTTP 422 |

## Bugs Caught & Fixed During Validation
1. **DE440s Mars Target Key:** `de440s.bsp` provides `MARS BARYCENTER` rather than `MARS`; updated `planets.py` to use `mars barycenter`.
2. **D9 Navamsa IEEE-754 Boundary Precision:** `30.0 // (30.0 / 9.0)` evaluated to `8.0` instead of `9.0` due to binary float representation of `10/3`; fixed to `int((lon * 9.0 + 1e-9) // 30.0) % 12 + 1`.

## Known Limitations & Remaining Discrepancies
- **Masa & Samvatsara:** Intentionally withheld (`null`) until explicit Amanta (South India) vs Purnimanta (North India) regional calendar convention is selected.
- **Vara (Weekday):** Reports civil local weekday; sunrise-to-sunrise Vedic Vara requires local sunrise calculation (planned follow-up).
- **Narrative Yogas/Doshas & Life Interpretations:** Documented in the rule registry (`GET /api/v1/methodology`) and intentionally marked `pending_verification` rather than fabricated.
- **Birthplace Dataset:** Local CC BY 4.0 GeoNames-derived seed prioritizes Telangana, Andhra Pradesh, major Indian cities, and key international hubs. Full village-level coverage requires loading the full GeoNames SQLite/FTS5 dump.
- **Independent Reference Precision:** Planetary longitudes match J2000.0 reference within `< 0.25°` tolerance in automated assertions and sub-arcsecond against DE440s; cross-validation against Swiss Ephemeris / Jagannatha Hora across 50+ historical charts is recommended prior to public commercial launch.
