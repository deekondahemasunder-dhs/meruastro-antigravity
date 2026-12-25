"""Sidereal Ascendant (Lagna) calculation using Local Apparent Sidereal Time."""

from __future__ import annotations

import math
from skyfield.api import Time
from app.astronomy.ayanamsa import normalize_deg, format_dms


def _true_obliquity_rad(t: Time) -> float:
    """Mean obliquity (Laskar / IAU 1980) plus nutation in obliquity approximation (arcsec)."""
    T = (t.tt - 2451545.0) / 36525.0
    # Mean obliquity in arcseconds (Meeus Eq. 22.2)
    eps0_arcsec = (
        84381.448
        - 46.8150 * T
        - 0.00059 * (T ** 2)
        + 0.001813 * (T ** 3)
    )
    # Leading nutation in obliquity term Δε ≈ +9.20" cos(Ω)
    omega_deg = normalize_deg(125.04452 - 1934.136261 * T)
    delta_eps_arcsec = 9.20 * math.cos(math.radians(omega_deg))
    return math.radians((eps0_arcsec + delta_eps_arcsec) / 3600.0)


def calculate_ascendant(
    t: Time,
    latitude_deg: float,
    longitude_deg: float,
    ayanamsa_deg: float,
) -> dict[str, float | str]:
    """Calculate the geocentric tropical and sidereal Ascendant (Lagna).

    Formula (standard spherical astronomy, eastern horizon intersection with ecliptic):
      LAST = GAST + longitude_east (in degrees)
      y = cos(LAST)
      x = -(sin(ε) * tan(φ) + cos(ε) * sin(LAST))
      λ_asc_tropical = atan2(y, x)
      λ_asc_sidereal = (λ_asc_tropical - ayanamsa) mod 360°

    Verified note: the negative sign on x ensures the ascending (eastern) intersection
    is returned across all four quadrants without the 180° Descendant ambiguity.
    """
    # Skyfield t.gast is Greenwich Apparent Sidereal Time in hours (0..24)
    last_deg = normalize_deg(float(t.gast) * 15.0 + longitude_deg)
    ramc_rad = math.radians(last_deg)
    phi_rad = math.radians(latitude_deg)
    eps_rad = _true_obliquity_rad(t)

    y = math.cos(ramc_rad)
    x = -(math.sin(eps_rad) * math.tan(phi_rad) + math.cos(eps_rad) * math.sin(ramc_rad))
    trop_asc_deg = normalize_deg(math.degrees(math.atan2(y, x)))
    sidereal_asc_deg = normalize_deg(trop_asc_deg - ayanamsa_deg)

    return {
        "tropical_longitude": round(trop_asc_deg, 6),
        "sidereal_longitude": round(sidereal_asc_deg, 6),
        "sidereal_dms": format_dms(sidereal_asc_deg),
        "last_deg": round(last_deg, 6),
    }
