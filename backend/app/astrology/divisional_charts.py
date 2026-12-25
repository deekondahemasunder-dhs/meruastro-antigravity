"""D1 Rashi and D9 Navamsa divisional chart builder (Parashara standard rules)."""

from __future__ import annotations

from typing import Optional
from app.astronomy.ayanamsa import normalize_deg, format_dms
from app.astrology.rashi import RASHIS, get_rashi_from_longitude, whole_sign_house


def navamsa_sign_number(sidereal_longitude_deg: float) -> int:
    """Compute D9 Navamsa zodiac sign (1..12) using the classical Parashara rule.

    Each sign of 30° is divided into 9 Navamsas of 3°20' (10/3 degrees).
    Starting sign of the Navamsa sequence depends on the D1 sign's element:
    - Fire signs (Aries=1, Leo=5, Sagittarius=9)  -> start at Aries (1)
    - Earth signs (Taurus=2, Virgo=6, Capricorn=10) -> start at Capricorn (10)
    - Air signs (Gemini=3, Libra=7, Aquarius=11)    -> start at Libra (7)
    - Water signs (Cancer=4, Scorpio=8, Pisces=12)  -> start at Cancer (4)

    Mathematically equivalent to the continuous zodiac formula:
      navamsa_index = floor(normalize_deg(lon) / (30/9)) mod 12
      sign_number = navamsa_index + 1
    """
    lon = normalize_deg(sidereal_longitude_deg)
    # Exact element-based multiplication avoids IEEE-754 division error at 30° multiples
    nav_index = int((lon * 9.0 + 1e-9) // 30.0) % 12
    return nav_index + 1


def build_divisional_chart(
    chart_id: str,
    title: str,
    subtitle: str,
    lagna_sidereal_deg: Optional[float],
    planets: list[dict],
    sign_translator,
) -> dict:
    """Build structured D1 or D9 chart payload independent of South/North/East presentation."""
    is_d9 = chart_id == "d9"

    lagna_sign: Optional[int] = None
    if lagna_sidereal_deg is not None:
        lagna_sign = (
            navamsa_sign_number(lagna_sidereal_deg)
            if is_d9
            else int(get_rashi_from_longitude(lagna_sidereal_deg)["number"])
        )

    cells: dict[str, dict] = {}
    for r in RASHIS:
        sn = int(r["number"])
        house_num = whole_sign_house(sn, lagna_sign) if lagna_sign is not None else None
        cells[str(sn)] = {
            "sign_number": sn,
            "sign_name": r["name"],
            "sign_localized": sign_translator(str(r["name"])),
            "house_number": house_num,
            "is_lagna": lagna_sign == sn,
            "planets": [],
        }

    for p in planets:
        lon = float(p["sidereal_longitude"])
        sign_num = (
            navamsa_sign_number(lon)
            if is_d9
            else int(get_rashi_from_longitude(lon)["number"])
        )
        deg_in_sign = lon % 30.0
        cells[str(sign_num)]["planets"].append(
            {
                "key": p["key"],
                "label": p["key"],
                "is_retrograde": bool(p["is_retrograde"]),
                "degree": f"{int(deg_in_sign):02d}°" if not is_d9 else "—",
            }
        )

    methodology = (
        "Parashara D9 Navamsa (3°20' per pada; continuous element-based 1/10/7/4 start)."
        if is_d9
        else "Sidereal D1 Rashi chart (Whole Sign / Lahiri ayanamsa)."
    )

    uncertainty_note = (
        None
        if lagna_sign is not None
        else "Birth time is unknown; Lagna and house numbers are withheld rather than estimated."
    )

    return {
        "chart_id": chart_id,
        "title": title,
        "subtitle": subtitle,
        "lagna_sign_number": lagna_sign,
        "lagna_available": lagna_sign is not None,
        "methodology": methodology,
        "uncertainty_note": uncertainty_note,
        "placements_by_sign": cells,
    }
