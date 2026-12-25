"""Orchestrates validated end-to-end Vedic horoscope calculations."""

from __future__ import annotations

from datetime import datetime, timezone
from app.core.config import settings
from app.schemas.horoscope import (
    HoroscopeCalculationRequest,
    HoroscopeCalculationResponse,
    UncertaintyItem,
    SectionAvailability,
)
from app.locations.timezone_resolver import resolve_local_to_utc
from app.astronomy.ephemeris import get_timescale, get_ephemeris_status
from app.astronomy.ayanamsa import calculate_ayanamsa, format_dms
from app.astronomy.planets import compute_apparent_tropical_planets
from app.astronomy.lunar_nodes import compute_lunar_nodes
from app.astronomy.ascendant import calculate_ascendant
from app.astrology.rashi import get_rashi_from_longitude, whole_sign_house
from app.astrology.nakshatra import get_nakshatra_from_longitude
from app.astrology.panchanga import calculate_panchanga
from app.astrology.divisional_charts import build_divisional_chart
from app.astrology.vimshottari import calculate_vimshottari_dasha
from app.rules.registry import get_registry_summary
from app.translations.dictionaries import (
    PLANET_SYMBOLS,
    translate_planet,
    translate_rashi,
    translate_nakshatra,
    translate_weekday,
)


def calculate_horoscope(
    request: HoroscopeCalculationRequest,
) -> HoroscopeCalculationResponse:
    """Compute a complete, real astronomical & Vedic astrology birth report."""
    lang = request.report_language

    # 1. Resolve historical timezone & validate date/time
    resolved = resolve_local_to_utc(
        birth_date_str=request.birth_date,
        birth_time_str=request.birth_time,
        time_accuracy=request.birth_time_accuracy,
        tz_id=request.timezone,
    )
    local_dt: datetime = resolved["local_dt"]
    utc_dt: datetime = resolved["utc_dt"]
    tz_info: dict = resolved["timezone_info"]
    is_time_unknown = request.birth_time_accuracy == "unknown"

    # 2. Skyfield time object
    ts = get_timescale()
    t = ts.from_datetime(utc_dt)

    # 3. Documented Ayanamsa (Chitrapaksha / Lahiri via IAU P03 precession)
    ayan = calculate_ayanamsa(t, request.ayanamsa)
    ayan_deg = float(ayan["degrees"])

    # 4. Apparent geocentric planetary longitudes + Lunar nodes (Rahu / Ketu)
    classical_planets = compute_apparent_tropical_planets(t, ayan_deg)
    nodes, node_methodology = compute_lunar_nodes(t, ayan_deg, request.node_type)
    all_bodies = classical_planets + nodes

    # 5. Sidereal Ascendant (Lagna) — withheld strictly when birth time is unknown
    asc_data = None
    lagna_sidereal_deg = None
    lagna_rashi = None
    if not is_time_unknown:
        asc_data = calculate_ascendant(
            t=t,
            latitude_deg=request.latitude,
            longitude_deg=request.longitude,
            ayanamsa_deg=ayan_deg,
        )
        lagna_sidereal_deg = float(asc_data["sidereal_longitude"])
        lagna_rashi = get_rashi_from_longitude(lagna_sidereal_deg)

    # 6. Enrich planetary positions with Rashi, Nakshatra, Pada, and Whole Sign House
    planet_positions: list[dict] = []
    sun_sidereal = 0.0
    moon_sidereal = 0.0
    for body in all_bodies:
        sid_lon = float(body["sidereal_longitude"])
        if body["key"] == "Su":
            sun_sidereal = sid_lon
        elif body["key"] == "Mo":
            moon_sidereal = sid_lon

        rashi = get_rashi_from_longitude(sid_lon)
        nak = get_nakshatra_from_longitude(sid_lon)
        house_num = (
            whole_sign_house(int(rashi["number"]), int(lagna_rashi["number"]))
            if lagna_rashi is not None
            else None
        )
        status = "Retrograde" if body["is_retrograde"] else "Direct"
        if body["key"] in ("Su", "Mo"):
            status = "Direct"

        planet_positions.append(
            {
                "key": body["key"],
                "symbol": PLANET_SYMBOLS[body["key"]],
                "name": body["name"],
                "sanskrit_name": body["sanskrit_name"],
                "localized_name": translate_planet(body["name"], lang),
                "tropical_longitude": body["tropical_longitude"],
                "sidereal_longitude": sid_lon,
                "sidereal_dms": format_dms(sid_lon),
                "latitude_deg": body["latitude_deg"],
                "speed_deg_per_day": body["speed_deg_per_day"],
                "is_retrograde": body["is_retrograde"],
                "rashi_number": int(rashi["number"]),
                "rashi_name": str(rashi["name"]),
                "rashi_localized": translate_rashi(str(rashi["name"]), lang),
                "rashi_degree": float(rashi["degree_in_sign"]),
                "rashi_degree_dms": str(rashi["degree_dms"]),
                "nakshatra_number": int(nak["number"]),
                "nakshatra_name": str(nak["name"]),
                "nakshatra_localized": translate_nakshatra(str(nak["name"]), lang),
                "nakshatra_pada": int(nak["pada"]),
                "nakshatra_lord": str(nak["lord"]),
                "house": house_num,
                "status": status,
            }
        )

    # 7. Moon Rashi & Nakshatra (Birth Profile core)
    moon_rashi = get_rashi_from_longitude(moon_sidereal)
    moon_nak = get_nakshatra_from_longitude(moon_sidereal)

    # 8. Panchanga at the reference instant
    panch_raw = calculate_panchanga(local_dt, sun_sidereal, moon_sidereal)
    panchanga_list = [
        {
            "key": "vara",
            "label": "Vara",
            "value": panch_raw["vara"]["value"],
            "localized_value": translate_weekday(panch_raw["vara"]["english"], lang),
            "index_number": panch_raw["vara"]["index"],
            "summary": "Weekday of birth date (civil local day).",
            "methodology": panch_raw["vara"]["methodology"],
            "extra": {"sanskrit": panch_raw["vara"]["sanskrit"]},
        },
        {
            "key": "tithi",
            "label": "Tithi",
            "value": panch_raw["tithi"]["name"],
            "localized_value": panch_raw["tithi"]["name"],
            "index_number": panch_raw["tithi"]["index"],
            "summary": f"{panch_raw['tithi']['paksha']} lunar day ({panch_raw['tithi']['elongation_deg']:.2f}° Moon–Sun elongation).",
            "methodology": panch_raw["tithi"]["methodology"],
            "extra": {"paksha": panch_raw["tithi"]["paksha"]},
        },
        {
            "key": "nakshatra",
            "label": "Nakshatra",
            "value": f"{panch_raw['nakshatra']['name']} (Pada {panch_raw['nakshatra']['pada']})",
            "localized_value": translate_nakshatra(panch_raw["nakshatra"]["name"], lang),
            "index_number": panch_raw["nakshatra"]["index"],
            "summary": f"Moon lunar mansion ruled by {panch_raw['nakshatra']['lord']}.",
            "methodology": panch_raw["nakshatra"]["methodology"],
            "extra": {"lord": panch_raw["nakshatra"]["lord"]},
        },
        {
            "key": "yoga",
            "label": "Yoga",
            "value": panch_raw["yoga"]["name"],
            "localized_value": panch_raw["yoga"]["name"],
            "index_number": panch_raw["yoga"]["index"],
            "summary": f"Luni-solar Yoga from Sun + Moon sidereal sum ({panch_raw['yoga']['sum_deg']:.2f}°).",
            "methodology": panch_raw["yoga"]["methodology"],
            "extra": {},
        },
        {
            "key": "karana",
            "label": "Karana",
            "value": panch_raw["karana"]["name"],
            "localized_value": panch_raw["karana"]["name"],
            "index_number": panch_raw["karana"]["index"],
            "summary": "Half-tithi segment at the birth instant.",
            "methodology": panch_raw["karana"]["methodology"],
            "extra": {},
        },
    ]

    # 9. D1 Rashi & D9 Navamsa Charts (independent of visual chart style!)
    d1_chart = build_divisional_chart(
        chart_id="d1",
        title="D1 Rashi Kundali",
        subtitle="Sidereal birth chart computed via NASA JPL DE440s (Lahiri)",
        lagna_sidereal_deg=lagna_sidereal_deg,
        planets=all_bodies,
        sign_translator=lambda name: translate_rashi(name, lang),
    )
    d9_chart = build_divisional_chart(
        chart_id="d9",
        title="D9 Navamsa Kundali",
        subtitle="Parashara 1/9th divisional chart (3°20' per segment)",
        lagna_sidereal_deg=lagna_sidereal_deg,
        planets=all_bodies,
        sign_translator=lambda name: translate_rashi(name, lang),
    )

    # 10. Vimshottari Mahadasha & Antardasha
    ref_utc = None
    if request.reference_datetime_utc:
        ref_utc = datetime.fromisoformat(request.reference_datetime_utc.replace("Z", "+00:00"))
    dasha = calculate_vimshottari_dasha(
        birth_utc=utc_dt,
        moon_sidereal_deg=moon_sidereal,
        reference_utc=ref_utc,
        year_length_days=settings.vimshottari_year_days,
        planet_translator=lambda name: translate_planet(name, lang),
    )

    # 11. Uncertainty warnings & honest section availability
    warnings: list[UncertaintyItem] = []
    if is_time_unknown:
        warnings.append(
            UncertaintyItem(
                code="UNKNOWN_BIRTH_TIME",
                severity="warning",
                message=(
                    "Birth time was marked unknown. Lagna, house placements, and exact "
                    "time-sensitive Dasha balance are withheld or date-anchored (12:00 UTC reference) "
                    "rather than fabricated."
                ),
            )
        )
    elif request.birth_time_accuracy == "approximate":
        warnings.append(
            UncertaintyItem(
                code="APPROXIMATE_BIRTH_TIME",
                severity="info",
                message=(
                    "Birth time marked approximate. If close to a sign or Nakshatra boundary, "
                    "Lagna, Navamsa (D9), and Dasha start dates may shift."
                ),
            )
        )
    if tz_info["is_ambiguous"]:
        warnings.append(
            UncertaintyItem(
                code="AMBIGUOUS_LOCAL_TIME",
                severity="warning",
                message=tz_info["note"],
            )
        )
    warnings.append(
        UncertaintyItem(
            code="MASA_SAMVATSARA_PENDING",
            severity="info",
            message=(
                "Masa and Samvatsara depend on regional lunisolar conventions "
                "(Amanta vs Purnimanta, Telugu/Kannada/Tamil/North Indian calendars) "
                "and are marked unavailable until explicitly configured."
            ),
        )
    )

    supported_sections = [
        SectionAvailability(section="planetary_positions", available=True, status="calculated", note="NASA JPL DE440s apparent geocentric longitudes (Lahiri)."),
        SectionAvailability(section="d1_chart", available=True, status="calculated", note="Lagna/houses withheld only if birth time is unknown."),
        SectionAvailability(section="d9_chart", available=True, status="calculated", note="Parashara D9 Navamsa; Lagna withheld if birth time is unknown."),
        SectionAvailability(section="panchanga", available=True, status="calculated", note="Instantaneous Panchanga; civil weekday noted for Vara."),
        SectionAvailability(section="vimshottari_dasha", available=True, status="calculated", note=f"{settings.vimshottari_year_days} days/year Gregorian convention."),
        SectionAvailability(section="yogas_doshas_interpretations", available=False, status="pending_verification", note="Rule registry documented; narrative interpretations intentionally withheld until verified."),
        SectionAvailability(section="life_interpretations", available=False, status="pending_verification", note="Not generated or hardcoded; awaiting reviewed source-backed rule engine."),
    ]

    eph_status = get_ephemeris_status()
    birth_time_display = (
        "Unknown (Not provided)"
        if is_time_unknown
        else f"{request.birth_time} ({tz_info['utc_offset_formatted']})"
    )

    return HoroscopeCalculationResponse(
        mode="live-engine",
        full_name=request.full_name,
        birth_date=resolved["birth_date"].strftime("%d/%m/%Y"),
        birth_time_display=birth_time_display,
        place_name=request.place_name,
        report_language=lang,
        chart_style=request.chart_style,
        timezone_info=tz_info,
        metadata={
            "engine_name": "MERU ASTRO Astronomy Engine",
            "engine_version": "1.0.0",
            "ephemeris_file": str(eph_status["ephemeris_file"]),
            "ephemeris_version": str(eph_status["version"]),
            "coordinate_frame": "True ecliptic and equinox of date (Skyfield ecliptic_frame)",
            "position_type": "Apparent geocentric (light-time, aberration & deflection corrected)",
            "time_scale": "TT (Terrestrial Time) for ephemeris & precession; UTC/IANA tzdata for civil conversion",
            "ayanamsa_system": str(ayan["system"]),
            "ayanamsa_degrees": float(ayan["degrees"]),
            "ayanamsa_dms": str(ayan["dms"]),
            "ayanamsa_methodology": str(ayan["methodology"]),
            "house_system": "Whole Sign (Rashi Chakra)",
            "node_type": request.node_type,
            "node_methodology": node_methodology,
            "calculation_timestamp_utc": datetime.now(timezone.utc).isoformat(),
            "precision_note": "Planetary longitudes from JPL DE440s are sub-arcsecond; ayanamsa uses IAU P03 precession.",
        },
        birth_profile={
            "janma_rashi": f"{moon_rashi['name']} ({moon_rashi['sanskrit']})",
            "janma_rashi_localized": translate_rashi(str(moon_rashi["name"]), lang),
            "rashi_number": int(moon_rashi["number"]),
            "rashi_lord": str(moon_rashi["lord"]),
            "nakshatra": str(moon_nak["name"]),
            "nakshatra_localized": translate_nakshatra(str(moon_nak["name"]), lang),
            "nakshatra_number": int(moon_nak["number"]),
            "nakshatra_pada": int(moon_nak["pada"]),
            "nakshatra_lord": str(moon_nak["lord"]),
            "lagna": f"{lagna_rashi['name']} ({lagna_rashi['sanskrit']})" if lagna_rashi else None,
            "lagna_localized": translate_rashi(str(lagna_rashi["name"]), lang) if lagna_rashi else None,
            "lagna_sign_number": int(lagna_rashi["number"]) if lagna_rashi else None,
            "lagna_lord": str(lagna_rashi["lord"]) if lagna_rashi else None,
            "lagna_degree_dms": str(lagna_rashi["degree_dms"]) if lagna_rashi else None,
            "weekday": panch_raw["vara"]["english"],
            "weekday_localized": translate_weekday(panch_raw["vara"]["english"], lang),
            "tithi": panch_raw["tithi"]["name"],
            "paksha": panch_raw["tithi"]["paksha"],
            "yoga": panch_raw["yoga"]["name"],
            "karana": panch_raw["karana"]["name"],
            "gana": str(moon_nak["gana"]),
            "yoni": str(moon_nak["yoni"]),
            "nadi": str(moon_nak["nadi"]),
            "masa": None,
            "samvatsara": None,
            "regional_calendar_note": "Amanta (South India) and Purnimanta (North India) Masa/Samvatsara differ; withheld until regional convention is selected.",
        },
        planetary_positions=planet_positions,
        d1_chart=d1_chart,
        d9_chart=d9_chart,
        panchanga=panchanga_list,
        vimshottari_dasha=dasha,
        rule_registry_summary=get_registry_summary(),
        uncertainty_warnings=warnings,
        supported_sections=supported_sections,
    )
