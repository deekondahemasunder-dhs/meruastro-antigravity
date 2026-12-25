# MERU ASTRO — Astronomical & Vedic Astrology Engine Methodology

**Version:** `1.0.0`  
**Ephemeris:** NASA JPL `DE440s` (`de440s.bsp`, 1849–2150 CE, public domain)  
**Library:** Skyfield `1.55` (MIT License) + `jplephem 2.24` (MIT License) + `numpy` (BSD-3-Clause)

> Swiss Ephemeris is intentionally **not** used due to its AGPL / commercial licensing terms.

## 1. Time Scales & Historical Timezone Conversion
- Local birth dates (`YYYY-MM-DD` or `DD/MM/YYYY`) and 24-hour times (`HH:MM`) are resolved against the **IANA Time Zone Database** via Python `zoneinfo` + `tzdata`.
- Historical offsets are respected (e.g., India UTC+06:30 War Time in 1942–1945).
- **Nonexistent local times** (DST spring-forward gaps) are rejected with HTTP `422`.
- **Ambiguous local times** (DST fall-back overlaps) are flagged with `is_ambiguous: true` and resolved deterministically using `fold=0`.
- **Unknown birth times** never silently substitute midnight or noon. Lagna, house placements, and Lagna-dependent D1/D9 indicators are withheld (`null` / `unavailable`).
- Planetary calculations use **Terrestrial Time (TT)** inside Skyfield; civil display uses resolved local/UTC offsets.

## 2. Planetary Positions
- Classical 7 grahas (`Sun`, `Moon`, `Mars`, `Mercury`, `Jupiter`, `Venus`, `Saturn`) are computed as **apparent geocentric ecliptic positions** referred to the true equinox of date (`earth.at(t).observe(body).apparent().frame_latlon(ecliptic_frame)`).
- DE440s targets: `sun`, `moon`, `mars barycenter`, `mercury`, `jupiter barycenter`, `venus`, `saturn barycenter`.
- Daily angular velocity uses central finite differences (`±30 minutes`). Retrograde status is flagged for Mars–Saturn when `speed_deg_per_day < 0`.

## 3. Ayanamsa (Chitrapaksha / Lahiri)
- Anchored at J2000.0 (`JD_TT = 2451545.0`): `23° 51' 25.5324"` (`23.8570923333°`).
- General precession in longitude uses the IAU/Capitaine-2003 (P03) polynomial in Julian centuries of TT (`T`):
  `p(T) = 5028.796195"·T + 1.1054348"·T² + 0.00007964"·T³ - 0.000023857"·T⁴`
- No fixed offset is used. The exact calculated Ayanamsa value is returned with every report.

## 4. Lunar Nodes (Rahu & Ketu)
- **Mean Node (default):** Meeus *Astronomical Algorithms* Eq. 47.7 (TT).
- **True (Osculating) Node:** Instantaneous ascending node derived from the Moon's geocentric state vector cross-product `h = r × v`, `n = k × h` in the true ecliptic frame of date.
- Ketu is strictly `normalize_deg(Rahu + 180°)`.

## 5. Sidereal Ascendant (Lagna)
- Uses Skyfield Greenwich Apparent Sidereal Time (`t.gast`), observer East longitude, and true obliquity of the ecliptic (`ε = ε₀ + Δε`):
  - `LAST = (GAST × 15° + λ_east) mod 360°`
  - `y = cos(LAST)`
  - `x = -(sin(ε)·tan(φ) + cos(ε)·sin(LAST))`
  - `λ_asc_tropical = atan2(y, x)`
  - `λ_asc_sidereal = (λ_asc_tropical - ayanamsa) mod 360°`

## 6. Divisional Charts & Houses
- **House System:** Whole Sign (`Rashi Chakra`).
- **D1 Rashi Chart:** 30° sidereal signs (`floor(lon / 30°) + 1`).
- **D9 Navamsa Chart:** Classical Parashara 1/9th division (`3°20'` each; Fire → Aries, Earth → Capricorn, Air → Libra, Water → Cancer), computed as `int((lon * 9.0 + 1e-9) // 30.0) % 12 + 1` to avoid IEEE-754 floating-point boundary drift at `30°` multiples.
- South, North, and East Indian SVG renderers share identical calculated placement payloads.

## 7. Panchanga & Vimshottari Dasha
- **Tithi:** `floor(((Moon - Sun) mod 360°) / 12°) + 1` (1–15 Shukla, 16–30 Krishna).
- **Nakshatra / Pada:** 27 segments of `13°20'` / 108 padas of `3°20'`.
- **Yoga:** `floor(((Sun + Moon) mod 360°) / (360°/27)) + 1`.
- **Karana:** `floor(((Moon - Sun) mod 360°) / 6°) + 1`.
- **Vara:** Civil local weekday returned with explicit note distinguishing it from sunrise-based Vedic Vara.
- **Vimshottari Dasha:** Classical 120-year sequence (BPHS Ch. 46) using `365.2425` days/year (mean Gregorian tropical year, configurable via `MERU_VIMSHOTTARI_YEAR_DAYS`).

## 8. Dependency Licensing Summary
| Package | License | Commercial Use |
| --- | --- | --- |
| `fastapi` | MIT | Permitted |
| `uvicorn` | BSD-3-Clause | Permitted |
| `pydantic` | MIT | Permitted |
| `skyfield` | MIT | Permitted |
| `jplephem` | MIT | Permitted |
| `numpy` | BSD-3-Clause | Permitted |
| `tzdata` | Apache-2.0 / Public Domain | Permitted |
| `NASA JPL DE440s` | Public Domain (US Govt) | Permitted |
| `GeoNames seed coords` | CC BY 4.0 (attribution required) | Permitted with attribution |
