"""Lunar node calculations (Rahu & Ketu) — Mean Node and True (Osculating) Node."""

from __future__ import annotations

import numpy as np
from typing import Any
from skyfield.api import Time
from skyfield.framelib import ecliptic_frame
from app.astronomy.ephemeris import get_ephemeris, get_timescale
from app.astronomy.ayanamsa import normalize_deg


def _mean_ascending_node_tropical_deg(t: Time) -> float:
    """Mean longitude of the Moon's ascending node (Meeus, Astronomical Algorithms, Eq. 47.7).

    Ω = 125.0445479° - 1934.1362891°*T + 0.0020754°*T^2 + T^3/467441 - T^4/60616000
    where T is Julian centuries of TT since J2000.0.
    """
    T = (t.tt - 2451545.0) / 36525.0
    omega = (
        125.0445479
        - 1934.1362891 * T
        + 0.0020754 * (T ** 2)
        + (T ** 3) / 467441.0
        - (T ** 4) / 60616000.0
    )
    return normalize_deg(omega)


def _true_ascending_node_tropical_deg(t: Time) -> float:
    """Instantaneous (osculating) ascending node of the Moon's geocentric orbit.

    Computed directly from the Moon's geocentric position r and velocity v expressed
    in the true ecliptic frame of date:
      h = r × v   (specific orbital angular momentum)
      n = k × h   (ascending node vector, k = [0, 0, 1])
      Ω = atan2(n_y, n_x)
    """
    eph = get_ephemeris()
    moon_rel = (eph["moon"] - eph["earth"]).at(t)
    # Transform position & velocity vectors to true ecliptic of date
    pos_km, vel_km_s = moon_rel.frame_xyz_and_velocity(ecliptic_frame)
    r = np.array(pos_km.km, dtype=float)
    v = np.array(vel_km_s.km_per_s, dtype=float)
    h = np.cross(r, v)
    n = np.array([-h[1], h[0], 0.0], dtype=float)
    omega_rad = np.arctan2(n[1], n[0])
    return normalize_deg(float(np.degrees(omega_rad)))


def _signed_diff(after_deg: float, before_deg: float) -> float:
    return (after_deg - before_deg + 180.0) % 360.0 - 180.0


def compute_lunar_nodes(
    t: Time, ayanamsa_deg: float, node_type: str = "mean"
) -> tuple[list[dict[str, Any]], str]:
    """Calculate Rahu (ascending node) and Ketu (descending node = Rahu + 180°)."""
    ts = get_timescale()
    dt_days = 1.0 / 24.0  # 1 hour for instantaneous speed estimate
    t_before = ts.tt_jd(t.tt - dt_days)
    t_after = ts.tt_jd(t.tt + dt_days)

    if node_type == "true":
        rahu_trop = _true_ascending_node_tropical_deg(t)
        rahu_before = _true_ascending_node_tropical_deg(t_before)
        rahu_after = _true_ascending_node_tropical_deg(t_after)
        methodology = (
            "True (osculating) lunar ascending node computed from DE440s geocentric "
            "Moon state vector cross-product (r × v) in the true ecliptic of date."
        )
    else:
        rahu_trop = _mean_ascending_node_tropical_deg(t)
        rahu_before = _mean_ascending_node_tropical_deg(t_before)
        rahu_after = _mean_ascending_node_tropical_deg(t_after)
        methodology = (
            "Mean lunar ascending node (Meeus Astronomical Algorithms, Eq. 47.7, TT)."
        )

    speed = _signed_diff(rahu_after, rahu_before) / (2.0 * dt_days)
    rahu_sidereal = normalize_deg(rahu_trop - ayanamsa_deg)
    ketu_trop = normalize_deg(rahu_trop + 180.0)
    ketu_sidereal = normalize_deg(rahu_sidereal + 180.0)

    is_retro = speed < 0.0
    nodes = [
        {
            "key": "Ra",
            "name": "Rahu",
            "sanskrit_name": "Rahu (North Node)",
            "tropical_longitude": round(rahu_trop, 6),
            "sidereal_longitude": round(rahu_sidereal, 6),
            "latitude_deg": 0.0,
            "speed_deg_per_day": round(speed, 6),
            "is_retrograde": is_retro,
        },
        {
            "key": "Ke",
            "name": "Ketu",
            "sanskrit_name": "Ketu (South Node)",
            "tropical_longitude": round(ketu_trop, 6),
            "sidereal_longitude": round(ketu_sidereal, 6),
            "latitude_deg": 0.0,
            "speed_deg_per_day": round(speed, 6),
            "is_retrograde": is_retro,
        },
    ]
    return nodes, methodology
