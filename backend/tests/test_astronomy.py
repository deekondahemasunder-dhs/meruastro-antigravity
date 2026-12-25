"""Astronomical and Vedic calculation accuracy tests against DE440s & reference data."""

from __future__ import annotations

from datetime import datetime, timezone
import pytest
from app.astronomy.ephemeris import get_timescale
from app.astronomy.ayanamsa import calculate_lahiri_ayanamsa, normalize_deg
from app.astronomy.planets import compute_apparent_tropical_planets
from app.astronomy.lunar_nodes import compute_lunar_nodes
from app.astronomy.ascendant import calculate_ascendant
from app.astrology.rashi import get_rashi_from_longitude
from app.astrology.nakshatra import get_nakshatra_from_longitude
from app.astrology.divisional_charts import navamsa_sign_number
from app.astrology.panchanga import calculate_panchanga


def test_lahiri_ayanamsa_j2000_reference():
    ts = get_timescale()
    t = ts.tt_jd(2451545.0)  # J2000.0
    ayan = calculate_lahiri_ayanamsa(t)
    # Standard Lahiri at J2000.0 is 23°51'25.5" ≈ 23.85709°
    assert ayan["degrees"] == pytest.approx(23.857092, abs=0.001)


def test_lahiri_ayanamsa_2025_precession_progression():
    ts = get_timescale()
    t = ts.from_datetime(datetime(2025, 1, 1, 0, 0, 0, tzinfo=timezone.utc))
    ayan = calculate_lahiri_ayanamsa(t)
    # ~25 years * 50.29"/yr ≈ +0.3492° -> ~24.2063°
    assert ayan["degrees"] == pytest.approx(24.2063, abs=0.01)


def test_de440s_planets_and_j2000_sun():
    ts = get_timescale()
    t = ts.from_datetime(datetime(2000, 1, 1, 12, 0, 0, tzinfo=timezone.utc))
    ayan_deg = float(calculate_lahiri_ayanamsa(t)["degrees"])
    planets = compute_apparent_tropical_planets(t, ayan_deg)
    assert len(planets) == 7

    sun = next(p for p in planets if p["key"] == "Su")
    # At J2000.0 (2000-01-01 12:00 UTC), Sun apparent tropical longitude is ~280.4° (Capricorn)
    assert sun["tropical_longitude"] == pytest.approx(280.37, abs=0.25)
    assert sun["sidereal_longitude"] == pytest.approx(256.51, abs=0.25)
    assert sun["is_retrograde"] is False


def test_rahu_ketu_exact_180_opposition_mean_and_true():
    ts = get_timescale()
    t = ts.from_datetime(datetime(1995, 8, 14, 1, 0, 0, tzinfo=timezone.utc))
    ayan_deg = float(calculate_lahiri_ayanamsa(t)["degrees"])

    for mode in ("mean", "true"):
        nodes, _method = compute_lunar_nodes(t, ayan_deg, node_type=mode)
        rahu, ketu = nodes[0], nodes[1]
        sep = normalize_deg(ketu["sidereal_longitude"] - rahu["sidereal_longitude"])
        assert sep == pytest.approx(180.0, abs=1e-4)


def test_ascendant_returns_valid_sidereal_range():
    ts = get_timescale()
    # Hyderabad 1995-08-14 06:30 IST = 01:00 UTC (shortly after sunrise -> Sun near Lagna!)
    t = ts.from_datetime(datetime(1995, 8, 14, 1, 0, 0, tzinfo=timezone.utc))
    ayan_deg = float(calculate_lahiri_ayanamsa(t)["degrees"])
    planets = compute_apparent_tropical_planets(t, ayan_deg)
    sun_sid = next(p for p in planets if p["key"] == "Su")["sidereal_longitude"]

    asc = calculate_ascendant(t, latitude_deg=17.3850, longitude_deg=78.4867, ayanamsa_deg=ayan_deg)
    # Near sunrise, Ascendant must be within ~20° of the Sun!
    diff = abs((asc["sidereal_longitude"] - sun_sid + 180) % 360 - 180)
    assert diff < 25.0


def test_rashi_nakshatra_pada_and_d9_boundaries():
    assert get_rashi_from_longitude(0.0)["name"] == "Aries"
    assert get_rashi_from_longitude(29.999)["name"] == "Aries"
    assert get_rashi_from_longitude(30.0)["name"] == "Taurus"
    assert get_rashi_from_longitude(359.999)["name"] == "Pisces"

    assert get_nakshatra_from_longitude(0.0)["pada"] == 1
    assert get_nakshatra_from_longitude(3.34)["pada"] == 2
    assert get_nakshatra_from_longitude(6.67)["pada"] == 3
    assert get_nakshatra_from_longitude(10.01)["pada"] == 4

    # Parashara D9 element starting signs:
    assert navamsa_sign_number(0.0) == 1     # Aries (Fire) -> Aries
    assert navamsa_sign_number(30.0) == 10   # Taurus (Earth) -> Capricorn
    assert navamsa_sign_number(60.0) == 7    # Gemini (Air) -> Libra
    assert navamsa_sign_number(90.0) == 4    # Cancer (Water) -> Cancer


def test_panchanga_full_moon_and_new_moon():
    dt = datetime(2025, 1, 1, 12, 0, 0)
    p_shukla = calculate_panchanga(dt, sun_sidereal_deg=10.0, moon_sidereal_deg=185.0)
    assert p_shukla["tithi"]["index"] == 15
    assert p_shukla["tithi"]["name"] == "Purnima"

    p_amavasya = calculate_panchanga(dt, sun_sidereal_deg=10.0, moon_sidereal_deg=5.0)
    assert p_amavasya["tithi"]["index"] == 30
    assert p_amavasya["tithi"]["name"] == "Amavasya"
