"""Documented Chitrapaksha / Lahiri Ayanamsa calculation.

Convention:
- Reference epoch: J2000.0 (JD_TT = 2451545.0).
- Lahiri / Chitrapaksha ayanamsa at J2000.0: 23°51'25.5324" = 23.8570923333°
  (aligned with the Indian Astronomical Ephemeris / Rashtriya Panchanga definition
  fixing Spica / Chitra near 180°00'00" sidereal longitude).
- General precession in longitude uses the standard IAU/Capitaine-2003 (P03)
  polynomial relative to J2000.0 in Julian centuries of TT (T):
    p(T) = 5028.796195"*T + 1.1054348"*T^2 + 0.00007964"*T^3 - 0.000023857"*T^4
  This avoids any crude fixed-offset approximation while keeping the architecture
  extensible for additional ayanamsa systems (Raman, KP, Fagan-Bradley) later.
"""

from __future__ import annotations

from skyfield.api import Time


LAHIRI_J2000_DEG = 23.0 + 51.0 / 60.0 + 25.5324 / 3600.0  # 23.8570923333 deg


def normalize_deg(angle: float) -> float:
    """Normalize an angle into [0.0, 360.0)."""
    return angle % 360.0


def format_dms(angle_deg: float) -> str:
    """Format decimal degrees into DD° MM' SS.S\" string."""
    total_seconds = round(abs(angle_deg) * 3600.0, 1)
    deg = int(total_seconds // 3600)
    rem = total_seconds - deg * 3600
    minutes = int(rem // 60)
    seconds = rem - minutes * 60
    sign = "-" if angle_deg < 0 else ""
    return f"{sign}{deg:02d}° {minutes:02d}' {seconds:04.1f}\""


def general_precession_deg(t: Time) -> float:
    """Accumulated general precession in longitude from J2000.0 to time t (IAU P03)."""
    # Julian centuries of Terrestrial Time (TT) since J2000.0
    T = (t.tt - 2451545.0) / 36525.0
    arcsec = (
        5028.796195 * T
        + 1.1054348 * (T ** 2)
        + 0.00007964 * (T ** 3)
        - 0.000023857 * (T ** 4)
    )
    return arcsec / 3600.0


def calculate_lahiri_ayanamsa(t: Time) -> dict[str, str | float]:
    """Return Chitrapaksha / Lahiri ayanamsa (degrees + DMS + methodology note)."""
    ayanamsa_deg = normalize_deg(LAHIRI_J2000_DEG + general_precession_deg(t))
    return {
        "system": "lahiri",
        "degrees": round(ayanamsa_deg, 6),
        "dms": format_dms(ayanamsa_deg),
        "methodology": (
            "Chitrapaksha / Lahiri ayanamsa anchored at J2000.0 "
            "(23°51'25.5324\") with IAU P03 general precession in longitude (TT)."
        ),
    }


def calculate_ayanamsa(t: Time, system: str = "lahiri") -> dict[str, str | float]:
    if system == "lahiri":
        return calculate_lahiri_ayanamsa(t)
    raise ValueError(f"Unsupported ayanamsa system: {system!r}. Only 'lahiri' is currently verified.")
