"""Zodiac sign (Rashi) definitions, lords, and degree helpers."""

from __future__ import annotations

from app.astronomy.ayanamsa import normalize_deg, format_dms


RASHIS: list[dict[str, str | int]] = [
    {"number": 1, "name": "Aries", "sanskrit": "Mesha", "lord": "Mars", "abbr": "Ar", "element": "Fire", "modality": "Movable"},
    {"number": 2, "name": "Taurus", "sanskrit": "Vrishabha", "lord": "Venus", "abbr": "Ta", "element": "Earth", "modality": "Fixed"},
    {"number": 3, "name": "Gemini", "sanskrit": "Mithuna", "lord": "Mercury", "abbr": "Ge", "element": "Air", "modality": "Dual"},
    {"number": 4, "name": "Cancer", "sanskrit": "Karka", "lord": "Moon", "abbr": "Cn", "element": "Water", "modality": "Movable"},
    {"number": 5, "name": "Leo", "sanskrit": "Simha", "lord": "Sun", "abbr": "Le", "element": "Fire", "modality": "Fixed"},
    {"number": 6, "name": "Virgo", "sanskrit": "Kanya", "lord": "Mercury", "abbr": "Vi", "element": "Earth", "modality": "Dual"},
    {"number": 7, "name": "Libra", "sanskrit": "Tula", "lord": "Venus", "abbr": "Li", "element": "Air", "modality": "Movable"},
    {"number": 8, "name": "Scorpio", "sanskrit": "Vrishchika", "lord": "Mars", "abbr": "Sc", "element": "Water", "modality": "Fixed"},
    {"number": 9, "name": "Sagittarius", "sanskrit": "Dhanu", "lord": "Jupiter", "abbr": "Sg", "element": "Fire", "modality": "Dual"},
    {"number": 10, "name": "Capricorn", "sanskrit": "Makara", "lord": "Saturn", "abbr": "Cp", "element": "Earth", "modality": "Movable"},
    {"number": 11, "name": "Aquarius", "sanskrit": "Kumbha", "lord": "Saturn", "abbr": "Aq", "element": "Air", "modality": "Fixed"},
    {"number": 12, "name": "Pisces", "sanskrit": "Meena", "lord": "Jupiter", "abbr": "Pi", "element": "Water", "modality": "Dual"},
]


def get_rashi_from_longitude(sidereal_longitude_deg: float) -> dict[str, str | int | float]:
    """Return 1-based Rashi (1=Aries .. 12=Pisces), lord, and degree within sign."""
    lon = normalize_deg(sidereal_longitude_deg)
    sign_index = int(lon // 30.0)
    sign_number = sign_index + 1
    deg_in_sign = lon - (sign_index * 30.0)
    info = RASHIS[sign_index]
    return {
        "number": sign_number,
        "name": info["name"],
        "sanskrit": info["sanskrit"],
        "lord": info["lord"],
        "abbr": info["abbr"],
        "modality": info["modality"],
        "degree_in_sign": round(deg_in_sign, 6),
        "degree_dms": format_dms(deg_in_sign),
    }


def get_rashi_by_number(sign_number: int) -> dict[str, str | int]:
    idx = ((sign_number - 1) % 12)
    return RASHIS[idx]


def whole_sign_house(planet_sign_number: int, lagna_sign_number: int) -> int:
    """Whole Sign (Rashi Chakra) house placement 1..12."""
    return ((planet_sign_number - lagna_sign_number) % 12) + 1
