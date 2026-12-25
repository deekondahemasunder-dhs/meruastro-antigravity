"""Pydantic request and response schemas for horoscope calculation endpoints."""

from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, Field


BirthTimeAccuracy = Literal["exact", "approximate", "unknown"]
ReportLanguage = Literal["en", "te", "hi"]
ChartStyle = Literal["south", "north", "east"]
AyanamsaSystem = Literal["lahiri"]
HouseSystem = Literal["whole_sign"]
NodeType = Literal["mean", "true"]


class HoroscopeCalculationRequest(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=120)
    birth_date: str = Field(
        ...,
        description="ISO date YYYY-MM-DD or DD/MM/YYYY",
        min_length=8,
        max_length=10,
    )
    birth_time: Optional[str] = Field(
        default=None,
        description="24-hour local time HH:MM (or HH:MM:SS). Required unless birth_time_accuracy is 'unknown'.",
    )
    birth_time_accuracy: BirthTimeAccuracy = "exact"
    latitude: float = Field(..., ge=-90.0, le=90.0)
    longitude: float = Field(..., ge=-180.0, le=180.0)
    timezone: str = Field(..., min_length=2, max_length=64)
    place_name: Optional[str] = Field(default=None, max_length=160)
    report_language: ReportLanguage = "en"
    chart_style: ChartStyle = "south"
    ayanamsa: AyanamsaSystem = "lahiri"
    house_system: HouseSystem = "whole_sign"
    node_type: NodeType = "mean"
    reference_datetime_utc: Optional[str] = Field(
        default=None,
        description="Optional ISO UTC timestamp for deterministic current Dasha evaluation in tests.",
    )


class TimezoneInfo(BaseModel):
    timezone_id: str
    local_datetime_iso: Optional[str] = None
    utc_datetime_iso: str
    utc_offset_formatted: str
    utc_offset_seconds: int
    is_dst: bool
    is_ambiguous: bool = False
    is_nonexistent: bool = False
    time_accuracy: BirthTimeAccuracy
    note: str


class CalculationMetadata(BaseModel):
    engine_name: str
    engine_version: str
    ephemeris_file: str
    ephemeris_version: str
    coordinate_frame: str
    position_type: str
    time_scale: str
    ayanamsa_system: str
    ayanamsa_degrees: float
    ayanamsa_dms: str
    ayanamsa_methodology: str
    house_system: str
    node_type: str
    node_methodology: str
    calculation_timestamp_utc: str
    precision_note: str


class PlanetPosition(BaseModel):
    key: str
    symbol: str
    name: str
    sanskrit_name: str
    localized_name: str
    tropical_longitude: float
    sidereal_longitude: float
    sidereal_dms: str
    latitude_deg: Optional[float] = None
    speed_deg_per_day: float
    is_retrograde: bool
    rashi_number: int
    rashi_name: str
    rashi_localized: str
    rashi_degree: float
    rashi_degree_dms: str
    nakshatra_number: int
    nakshatra_name: str
    nakshatra_localized: str
    nakshatra_pada: int
    nakshatra_lord: str
    house: Optional[int] = None
    status: str


class ChartPlanetEntry(BaseModel):
    key: str
    label: str
    is_retrograde: bool = False
    degree: str


class ChartHouseCell(BaseModel):
    sign_number: int
    sign_name: str
    sign_localized: str
    house_number: Optional[int] = None
    is_lagna: bool = False
    planets: list[ChartPlanetEntry] = Field(default_factory=list)


class KundaliChartModel(BaseModel):
    chart_id: Literal["d1", "d9"]
    title: str
    subtitle: str
    lagna_sign_number: Optional[int] = None
    lagna_available: bool
    methodology: str
    uncertainty_note: Optional[str] = None
    placements_by_sign: dict[str, ChartHouseCell]


class PanchangaElement(BaseModel):
    key: Literal["vara", "tithi", "nakshatra", "yoga", "karana"]
    label: str
    value: str
    localized_value: str
    index_number: int
    summary: str
    methodology: str
    extra: dict[str, str] = Field(default_factory=dict)


class AntardashaPeriod(BaseModel):
    mahadasha_planet: str
    antardasha_planet: str
    label: str
    start_date_iso: str
    end_date_iso: str
    duration_days: float
    is_current: bool = False


class MahadashaPeriod(BaseModel):
    planet: str
    sanskrit_name: str
    localized_name: str
    start_date_iso: str
    end_date_iso: str
    duration_years: float
    is_current: bool = False
    progress_percent: Optional[float] = None
    sub_periods: list[AntardashaPeriod] = Field(default_factory=list)


class VimshottariDashaResult(BaseModel):
    methodology: str
    year_length_days: float
    birth_nakshatra: str
    birth_nakshatra_lord: str
    moon_fraction_remaining: float
    birth_balance_years: float
    birth_balance_formatted: str
    current_mahadasha: Optional[str] = None
    current_antardasha: Optional[str] = None
    periods: list[MahadashaPeriod]


class BirthProfileSummary(BaseModel):
    janma_rashi: str
    janma_rashi_localized: str
    rashi_number: int
    rashi_lord: str
    nakshatra: str
    nakshatra_localized: str
    nakshatra_number: int
    nakshatra_pada: int
    nakshatra_lord: str
    lagna: Optional[str] = None
    lagna_localized: Optional[str] = None
    lagna_sign_number: Optional[int] = None
    lagna_lord: Optional[str] = None
    lagna_degree_dms: Optional[str] = None
    weekday: str
    weekday_localized: str
    tithi: str
    paksha: str
    yoga: str
    karana: str
    gana: str
    yoni: str
    nadi: str
    masa: Optional[str] = None
    samvatsara: Optional[str] = None
    regional_calendar_note: str


class UncertaintyItem(BaseModel):
    code: str
    severity: Literal["info", "warning"]
    message: str


class SectionAvailability(BaseModel):
    section: str
    available: bool
    status: str
    note: str


class HoroscopeCalculationResponse(BaseModel):
    mode: Literal["live-engine"] = "live-engine"
    full_name: str
    birth_date: str
    birth_time_display: str
    place_name: Optional[str] = None
    report_language: ReportLanguage
    chart_style: ChartStyle
    timezone_info: TimezoneInfo
    metadata: CalculationMetadata
    birth_profile: BirthProfileSummary
    planetary_positions: list[PlanetPosition]
    d1_chart: KundaliChartModel
    d9_chart: KundaliChartModel
    panchanga: list[PanchangaElement]
    vimshottari_dasha: VimshottariDashaResult
    rule_registry_summary: dict[str, int]
    uncertainty_warnings: list[UncertaintyItem] = Field(default_factory=list)
    supported_sections: list[SectionAvailability] = Field(default_factory=list)
