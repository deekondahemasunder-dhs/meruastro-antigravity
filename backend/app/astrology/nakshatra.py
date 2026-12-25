"""27 Nakshatra definitions, lords, Pada boundaries, Gana, Yoni, and Nadi.

Reference: Classical Jyotisha (Brihat Parashara Hora Shastra / standard South & North
Indian Panchanga concordance). Each Nakshatra spans exactly 13°20' (800 arcminutes =
360/27 degrees). Each Pada spans exactly 3°20' (200 arcminutes = 360/108 degrees).
"""

from __future__ import annotations

from app.astronomy.ayanamsa import normalize_deg


NAKSHATRA_SPAN_DEG = 360.0 / 27.0  # 13.3333333333°
PADA_SPAN_DEG = 360.0 / 108.0      # 3.3333333333°

# (number, name, lord, gana, yoni, nadi)
NAKSHATRAS: list[tuple[int, str, str, str, str, str]] = [
    (1, "Ashwini", "Ketu", "Deva", "Ashva (Horse)", "Adi (Vata)"),
    (2, "Bharani", "Venus", "Manushya", "Gaja (Elephant)", "Madhya (Pitta)"),
    (3, "Krittika", "Sun", "Rakshasa", "Mesha (Sheep)", "Antya (Kapha)"),
    (4, "Rohini", "Moon", "Manushya", "Sarpa (Serpent)", "Antya (Kapha)"),
    (5, "Mrigashira", "Mars", "Deva", "Sarpa (Serpent)", "Madhya (Pitta)"),
    (6, "Ardra", "Rahu", "Manushya", "Shwana (Dog)", "Adi (Vata)"),
    (7, "Punarvasu", "Jupiter", "Deva", "Marjara (Cat)", "Adi (Vata)"),
    (8, "Pushya", "Saturn", "Deva", "Mesha (Sheep)", "Madhya (Pitta)"),
    (9, "Ashlesha", "Mercury", "Rakshasa", "Marjara (Cat)", "Antya (Kapha)"),
    (10, "Magha", "Ketu", "Rakshasa", "Mushaka (Rat)", "Antya (Kapha)"),
    (11, "Purva Phalguni", "Venus", "Manushya", "Mushaka (Rat)", "Madhya (Pitta)"),
    (12, "Uttara Phalguni", "Sun", "Manushya", "Gau (Cow)", "Adi (Vata)"),
    (13, "Hasta", "Moon", "Deva", "Mahisha (Buffalo)", "Adi (Vata)"),
    (14, "Chitra", "Mars", "Rakshasa", "Vyaghra (Tiger)", "Madhya (Pitta)"),
    (15, "Swati", "Rahu", "Deva", "Mahisha (Buffalo)", "Antya (Kapha)"),
    (16, "Vishakha", "Jupiter", "Rakshasa", "Vyaghra (Tiger)", "Antya (Kapha)"),
    (17, "Anuradha", "Saturn", "Deva", "Mriga (Deer)", "Madhya (Pitta)"),
    (18, "Jyeshtha", "Mercury", "Rakshasa", "Mriga (Deer)", "Adi (Vata)"),
    (19, "Mula", "Ketu", "Rakshasa", "Shwana (Dog)", "Adi (Vata)"),
    (20, "Purva Ashadha", "Venus", "Manushya", "Vanara (Monkey)", "Madhya (Pitta)"),
    (21, "Uttara Ashadha", "Sun", "Manushya", "Nakula (Mongoose)", "Antya (Kapha)"),
    (22, "Shravana", "Moon", "Deva", "Vanara (Monkey)", "Antya (Kapha)"),
    (23, "Dhanishta", "Mars", "Rakshasa", "Simha (Lion)", "Madhya (Pitta)"),
    (24, "Shatabhisha", "Rahu", "Rakshasa", "Ashva (Horse)", "Adi (Vata)"),
    (25, "Purva Bhadrapada", "Jupiter", "Manushya", "Simha (Lion)", "Adi (Vata)"),
    (26, "Uttara Bhadrapada", "Saturn", "Manushya", "Gau (Cow)", "Madhya (Pitta)"),
    (27, "Revati", "Mercury", "Deva", "Gaja (Elephant)", "Antya (Kapha)"),
]


def get_nakshatra_from_longitude(sidereal_longitude_deg: float) -> dict[str, str | int | float]:
    """Calculate Nakshatra (1..27), Pada (1..4), fraction elapsed, and traditional attributes."""
    lon = normalize_deg(sidereal_longitude_deg)
    idx = int(lon // NAKSHATRA_SPAN_DEG)
    if idx >= 27:
        idx = 26

    deg_into_nak = lon - (idx * NAKSHATRA_SPAN_DEG)
    fraction_elapsed = min(max(deg_into_nak / NAKSHATRA_SPAN_DEG, 0.0), 1.0)
    pada = int(deg_into_nak // PADA_SPAN_DEG) + 1
    if pada > 4:
        pada = 4

    num, name, lord, gana, yoni, nadi = NAKSHATRAS[idx]
    return {
        "number": num,
        "name": name,
        "lord": lord,
        "pada": pada,
        "gana": gana,
        "yoni": yoni,
        "nadi": nadi,
        "degree_into_nakshatra": round(deg_into_nak, 6),
        "fraction_elapsed": fraction_elapsed,
        "fraction_remaining": 1.0 - fraction_elapsed,
    }
