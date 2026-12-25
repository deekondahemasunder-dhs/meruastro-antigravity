# MERU ASTRO — FastAPI Astrology Calculation Engine

Real astronomical and Vedic astrology calculation service powered by **FastAPI**, **Skyfield**, and **NASA JPL DE440s** ephemeris.

## Quick Start

```bash
cd backend
uv venv --python 3.11 .venv
uv pip install --python .venv\Scripts\python.exe -r requirements.txt
.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

## Endpoints

- `GET /api/v1/health` — Engine and DE440s ephemeris status
- `GET /api/v1/locations/search?q=Hyderabad&country_code=IN` — Birthplace search (GeoNames CC BY 4.0 seed)
- `POST /api/v1/horoscope/calculate` — Full live astronomical & Vedic horoscope calculation
- `POST /api/v1/horoscope/report` — Report calculation endpoint
- `GET /api/v1/methodology` — Ephemeris, ayanamsa, and rule registry documentation
- `GET /docs` — Interactive OpenAPI documentation

## Tests

```bash
.venv\Scripts\python.exe -m pytest -v
```
