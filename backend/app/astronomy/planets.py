"""Geocentric apparent ecliptic positions for the 7 classical grahas (Skyfield + DE440s)."""

from __future__ import annotations

from typing import Any
from skyfield.api import Time
from skyfield.framelib import ecliptic_frame
from app.astronomy.ephemeris import get_ephemeris, get_timescale
from app.astronomy.ayanamsa import normalize_deg


PLANET_SPECS: list[tuple[str, str, str, str]] = [
    ("Su", "sun", "Sun", "Surya"),
    ("Mo", "moon", "Moon", "Chandra"),
    ("Ma", "mars barycenter", "Mars", "Mangala"),
    ("Me", "mercury", "Mercury", "Budha"),
    ("Ju", "jupiter barycenter", "Jupiter", "Guru"),
    ("Ve", "venus", "Venus", "Shukra"),
    ("Sa", "saturn barycenter", "Saturn", "Shani"),
]

# Time step for central finite-difference apparent angular velocity (days)
SPEED_STEP_DAYS = 1.0 / 48.0  # 30 minutes


def _signed_angle_diff(lon_after: float, lon_before: float) -> float:
    """Compute shortest signed angular delta (lon_after - lon_before) in (-180, 180]."""
    diff = (lon_after - lon_before + 180.0) % 360.0 - 180.0
    return diff


def compute_apparent_tropical_planets(
    t: Time, ayanamsa_deg: float
) -> list[dict[str, Any]]:
    """Calculate apparent geocentric ecliptic longitudes of date and daily speeds.

    Note on coordinate frame & position type:
    - Uses Skyfield's `earth.at(t).observe(body).apparent().frame_latlon(ecliptic_frame)`
      which returns apparent (light-time, aberration, and gravitational deflection corrected)
      ecliptic longitude and latitude referred to the true equinox of date.
    - Barycentric targets (`jupiter barycenter`, `saturn barycenter`) are used as standard
      in NASA JPL DE440s.
    """
    eph = get_ephemeris()
    ts = get_timescale()
    earth = eph["earth"]

    t_before = ts.tt_jd(t.tt - SPEED_STEP_DAYS)
    t_after = ts.tt_jd(t.tt + SPEED_STEP_DAYS)

    results: list[dict[str, Any]] = []
    for key, target_name, name, sanskrit_name in PLANET_SPECS:
        body = eph[target_name]

        astrometric = earth.at(t).observe(body)
        apparent = astrometric.apparent()
        lat, lon, _distance = apparent.frame_latlon(ecliptic_frame)
        trop_lon = normalize_deg(float(lon.degrees))
        lat_deg = float(lat.degrees)

        # Speed via central difference
        lon_b = float(
            earth.at(t_before).observe(body).apparent().frame_latlon(ecliptic_frame)[1].degrees
        )
        lon_a = float(
            earth.at(t_after).observe(body).apparent().frame_latlon(ecliptic_frame)[1].degrees
        )
        speed_deg_per_day = _signed_angle_diff(lon_a, lon_b) / (2.0 * SPEED_STEP_DAYS)

        sidereal_lon = normalize_deg(trop_lon - ayanamsa_deg)
        is_retro = key not in ("Su", "Mo") and speed_deg_per_day < 0.0

        results.append(
            {
                "key": key,
                "name": name,
                "sanskrit_name": sanskrit_name,
                "tropical_longitude": round(trop_lon, 6),
                "sidereal_longitude": round(sidereal_lon, 6),
                "latitude_deg": round(lat_deg, 6),
                "speed_deg_per_day": round(speed_deg_per_day, 6),
                "is_retrograde": is_retro,
            }
        )

    return results
