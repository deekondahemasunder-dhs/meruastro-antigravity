"""FastAPI application for MERU ASTRO Product 01 Real Astrology Engine."""

from __future__ import annotations

from typing import Optional
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.security import RequestSizeLimitMiddleware, SimpleRateLimitMiddleware
from app.schemas.locations import LocationSearchResponse
from app.schemas.horoscope import (
    HoroscopeCalculationRequest,
    HoroscopeCalculationResponse,
)
from app.astronomy.ephemeris import get_ephemeris_status
from app.locations.dataset import (
    search_locations,
    DATASET_ATTRIBUTION,
    DATASET_NOTE,
)
from app.rules.registry import list_rules, get_registry_summary
from app.services.horoscope_service import calculate_horoscope


app = FastAPI(
    title="MERU ASTRO — Real Astrology Calculation Engine",
    version="1.0.0",
    description=(
        "Versioned astronomical and Vedic astrology calculation API powered by "
        "Skyfield and NASA JPL DE440s ephemeris. No personal birth data is logged or stored."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)
app.add_middleware(RequestSizeLimitMiddleware, max_bytes=settings.max_request_bytes)
app.add_middleware(SimpleRateLimitMiddleware, max_requests_per_minute=settings.rate_limit_per_minute)


@app.exception_handler(ValueError)
async def value_error_handler(_request, exc: ValueError):
    return JSONResponse(status_code=422, content={"detail": str(exc)})


@app.get("/api/v1/health", tags=["System"])
def health_check():
    eph = get_ephemeris_status()
    return {
        "status": "ok" if eph["present_on_disk"] else "ephemeris_missing",
        "service": "meru-astro-engine",
        "version": "1.0.0",
        "ephemeris": eph,
    }


@app.get(
    "/api/v1/locations/search",
    response_model=LocationSearchResponse,
    tags=["Locations"],
)
def locations_search(
    q: str = Query(default="", max_length=120, description="Place, district, state, or regional name"),
    country_code: Optional[str] = Query(default=None, min_length=2, max_length=2),
    limit: int = Query(default=8, ge=1, le=25),
):
    results = search_locations(query=q, country_code=country_code, limit=limit)
    return LocationSearchResponse(
        query=q,
        country_code=country_code.upper() if country_code else None,
        total=len(results),
        results=results,
        attribution=DATASET_ATTRIBUTION,
        dataset_note=DATASET_NOTE,
    )


@app.post(
    "/api/v1/horoscope/calculate",
    response_model=HoroscopeCalculationResponse,
    tags=["Horoscope"],
)
def horoscope_calculate(payload: HoroscopeCalculationRequest):
    try:
        return calculate_horoscope(payload)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except FileNotFoundError as exc:
        raise HTTPException(
            status_code=503,
            detail="Astronomical ephemeris file is not available on the server.",
        ) from exc


@app.post(
    "/api/v1/horoscope/report",
    response_model=HoroscopeCalculationResponse,
    tags=["Horoscope"],
)
def horoscope_report(payload: HoroscopeCalculationRequest):
    """Full structured report payload (same live calculations, zero mock fallbacks)."""
    return horoscope_calculate(payload)


@app.get("/api/v1/methodology", tags=["Methodology"])
def get_methodology():
    return {
        "engine": "MERU ASTRO Astronomy Engine v1.0.0",
        "ephemeris": get_ephemeris_status(),
        "coordinate_frame": "True ecliptic and equinox of date",
        "position_type": "Apparent geocentric (Skyfield DE440s)",
        "ayanamsa": {
            "supported": ["lahiri"],
            "default": "lahiri",
            "definition": "Chitrapaksha / Lahiri anchored at J2000.0 (23°51'25.5324\") with IAU P03 precession.",
        },
        "lunar_nodes": {
            "supported": ["mean", "true"],
            "default": "mean",
        },
        "divisional_charts": {
            "supported": ["D1 (Rashi)", "D9 (Navamsa)"],
            "house_system": "Whole Sign (Rashi Chakra)",
        },
        "vimshottari_dasha": {
            "year_length_days": settings.vimshottari_year_days,
            "cycle_years": 120,
            "source": "Brihat Parashara Hora Shastra (BPHS) Ch. 46",
        },
        "rule_registry_summary": get_registry_summary(),
        "rules": list_rules(),
        "licensing_note": (
            "All runtime dependencies use permissive open-source licenses "
            "(MIT/BSD/Apache-2.0) or public-domain NASA JPL DE440s data. "
            "Swiss Ephemeris (AGPL/commercial) is intentionally NOT used."
        ),
    }
