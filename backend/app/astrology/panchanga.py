"""Vedic Panchanga calculations at the birth instant (Vara, Tithi, Nakshatra, Yoga, Karana)."""

from __future__ import annotations

from datetime import datetime
from app.astronomy.ayanamsa import normalize_deg
from app.astrology.nakshatra import get_nakshatra_from_longitude


TITHI_NAMES = [
    "",
    "Pratipada",
    "Dwitiya",
    "Tritiya",
    "Chaturthi",
    "Panchami",
    "Shashthi",
    "Saptami",
    "Ashtami",
    "Navami",
    "Dashami",
    "Ekadashi",
    "Dwadashi",
    "Trayodashi",
    "Chaturdashi",
    "Purnima",
    "Pratipada",
    "Dwitiya",
    "Tritiya",
    "Chaturthi",
    "Panchami",
    "Shashthi",
    "Saptami",
    "Ashtami",
    "Navami",
    "Dashami",
    "Ekadashi",
    "Dwadashi",
    "Trayodashi",
    "Chaturdashi",
    "Amavasya",
]

YOGA_NAMES = [
    "",
    "Vishkambha",
    "Priti",
    "Ayushman",
    "Saubhagya",
    "Shobhana",
    "Atiganda",
    "Sukarma",
    "Dhriti",
    "Shula",
    "Ganda",
    "Vriddhi",
    "Dhruva",
    "Vyaghata",
    "Harshana",
    "Vajra",
    "Siddhi",
    "Vyatipata",
    "Variyana",
    "Parigha",
    "Shiva",
    "Siddha",
    "Sadhya",
    "Shubha",
    "Shukla",
    "Brahma",
    "Indra",
    "Vaidhriti",
]

MOVABLE_KARANAS = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti (Bhadra)"]

WEEKDAY_SANSKRIT = [
    ("Monday", "Somavara"),
    ("Tuesday", "Mangalavara"),
    ("Wednesday", "Budhavara"),
    ("Thursday", "Guruvara"),
    ("Friday", "Shukravara"),
    ("Saturday", "Shanivara"),
    ("Sunday", "Ravivara"),
]


def get_karana_name(karana_number: int) -> str:
    """Return classical Karana name for 1..60 half-tithi index."""
    if karana_number == 1:
        return "Kimstughna"
    if karana_number == 58:
        return "Shakuni"
    if karana_number == 59:
        return "Chatushpada"
    if karana_number == 60:
        return "Naga"
    # Karana 2..57 cycle through the 7 movable karanas
    return MOVABLE_KARANAS[(karana_number - 2) % 7]


def calculate_panchanga(
    local_dt: datetime,
    sun_sidereal_deg: float,
    moon_sidereal_deg: float,
) -> dict[str, object]:
    """Compute the 5 Panchanga limbs at the exact birth instant.

    Conventions documented explicitly:
    - Tithi: floor(((Moon - Sun) mod 360) / 12) + 1  (1..30)
      1..15 = Shukla Paksha (waxing), 16..30 = Krishna Paksha (waning)
    - Nakshatra: Moon's sidereal longitude divided into 27 segments of 13°20'
    - Yoga: floor(((Sun + Moon) mod 360) / (360/27)) + 1  (1..27)
    - Karana: floor(((Moon - Sun) mod 360) / 6) + 1  (1..60 half-tithis)
    - Vara: Civil local weekday is reported here with an explicit note distinguishing
      it from traditional sunrise-to-sunrise Vedic Vara for pre-sunrise births.
    """
    diff = normalize_deg(moon_sidereal_deg - sun_sidereal_deg)
    tithi_num = int(diff // 12.0) + 1
    if tithi_num > 30:
        tithi_num = 30
    paksha = "Shukla Paksha" if tithi_num <= 15 else "Krishna Paksha"
    tithi_base = TITHI_NAMES[tithi_num]
    tithi_label = (
        tithi_base
        if tithi_num in (15, 30)
        else f"{'Shukla' if tithi_num <= 15 else 'Krishna'} {tithi_base}"
    )

    karana_num = int(diff // 6.0) + 1
    if karana_num > 60:
        karana_num = 60
    karana_name = get_karana_name(karana_num)

    yoga_sum = normalize_deg(sun_sidereal_deg + moon_sidereal_deg)
    yoga_num = int(yoga_sum // (360.0 / 27.0)) + 1
    if yoga_num > 27:
        yoga_num = 27
    yoga_name = YOGA_NAMES[yoga_num]

    nak = get_nakshatra_from_longitude(moon_sidereal_deg)

    weekday_idx = local_dt.weekday()  # 0=Monday .. 6=Sunday
    weekday_en, weekday_sa = WEEKDAY_SANSKRIT[weekday_idx]

    return {
        "vara": {
            "index": weekday_idx + 1,
            "english": weekday_en,
            "sanskrit": weekday_sa,
            "value": f"{weekday_en} ({weekday_sa})",
            "methodology": "Civil local weekday at birth date. Traditional sunrise-based Vara shifts at local sunrise.",
        },
        "tithi": {
            "index": tithi_num,
            "paksha": paksha,
            "name": tithi_label,
            "elongation_deg": round(diff, 4),
            "methodology": "Instantaneous angular elongation (Moon - Sun) / 12°.",
        },
        "nakshatra": {
            "index": nak["number"],
            "name": nak["name"],
            "pada": nak["pada"],
            "lord": nak["lord"],
            "methodology": "Moon sidereal longitude / 13°20' (Lahiri ayanamsa).",
        },
        "yoga": {
            "index": yoga_num,
            "name": yoga_name,
            "sum_deg": round(yoga_sum, 4),
            "methodology": "Combined sidereal sum (Sun + Moon) / 13°20'.",
        },
        "karana": {
            "index": karana_num,
            "name": karana_name,
            "methodology": "Half-tithi index floor((Moon - Sun) / 6°) + 1.",
        },
    }
