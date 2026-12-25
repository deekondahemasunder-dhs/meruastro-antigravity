import type {
  BirthDetailsFormValues,
  BirthplaceSuggestion,
} from "@/types/birth-details";
import type {
  ChartHousePlacement,
  HoroscopeReportResponse,
  PlanetKey,
} from "@/types/horoscope-report";

const API_BASE =
  process.env.NEXT_PUBLIC_ASTRO_ENGINE_URL || "http://localhost:8000";

export function formatBirthTimeDisplay(values: BirthDetailsFormValues): string {
  if (values.birthTimeAccuracy === "unknown") {
    return "Unknown (Time not provided)";
  }
  const hh = values.birthHour.padStart(2, "0");
  const mm = values.birthMinute.padStart(2, "0");
  const accuracySuffix =
    values.birthTimeAccuracy === "approximate" ? " (Approximate)" : "";

  if (values.timeFormat === "24h") {
    return `${hh}:${mm} hrs${accuracySuffix}`;
  }
  return `${hh}:${mm} ${values.birthPeriod}${accuracySuffix}`;
}

export function to24HourTime(values: BirthDetailsFormValues): string | null {
  if (values.birthTimeAccuracy === "unknown") {
    return null;
  }
  let hour = Number(values.birthHour);
  const minute = Number(values.birthMinute);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return null;

  if (values.timeFormat === "12h") {
    if (values.birthPeriod === "PM" && hour < 12) hour += 12;
    if (values.birthPeriod === "AM" && hour === 12) hour = 0;
  }
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export interface ApiLocationItem {
  id: string;
  name: string;
  district: string;
  state: string;
  country: string;
  country_code: string;
  latitude: number;
  longitude: number;
  timezone: string;
  regional_names?: Record<string, string>;
  approximate_warning?: string | null;
}

export async function searchBirthplacesApi(
  query: string,
  countryCode: string
): Promise<BirthplaceSuggestion[]> {
  const params = new URLSearchParams();
  params.set("q", query.trim());
  if (countryCode) params.set("country_code", countryCode);
  params.set("limit", "8");

  const res = await fetch(`${API_BASE}/api/v1/locations/search?${params.toString()}`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Location service returned HTTP ${res.status}.`);
  }

  const data = (await res.json()) as { results: ApiLocationItem[] };
  return data.results.map((item) => ({
    id: item.id,
    name: item.name,
    district: item.district,
    state: item.state,
    country: item.country,
    countryCode: item.country_code,
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone,
    isDemo: false,
  }));
}

interface BackendHoroscopeResponse {
  mode: "live-engine";
  full_name: string;
  birth_date: string;
  birth_time_display: string;
  place_name: string | null;
  report_language: "en" | "te" | "hi";
  chart_style: "south" | "north" | "east";
  timezone_info: {
    timezone_id: string;
    utc_datetime_iso: string;
    utc_offset_formatted: string;
    is_dst: boolean;
    is_ambiguous: boolean;
    note: string;
  };
  metadata: {
    engine_name: string;
    engine_version: string;
    ephemeris_file: string;
    ephemeris_version: string;
    ayanamsa_system: string;
    ayanamsa_degrees: number;
    ayanamsa_dms: string;
    house_system: string;
    node_type: string;
    calculation_timestamp_utc: string;
    precision_note: string;
  };
  birth_profile: {
    janma_rashi: string;
    janma_rashi_localized: string;
    rashi_lord: string;
    nakshatra: string;
    nakshatra_localized: string;
    nakshatra_pada: number;
    nakshatra_lord: string;
    lagna: string | null;
    lagna_localized: string | null;
    lagna_lord: string | null;
    lagna_degree_dms: string | null;
    weekday: string;
    weekday_localized: string;
    tithi: string;
    paksha: string;
    yoga: string;
    karana: string;
    gana: string;
    yoni: string;
    nadi: string;
    masa: string | null;
    samvatsara: string | null;
    regional_calendar_note: string;
  };
  planetary_positions: Array<{
    key: PlanetKey;
    symbol: string;
    name: string;
    sanskrit_name: string;
    localized_name: string;
    sidereal_dms: string;
    rashi_name: string;
    rashi_localized: string;
    nakshatra_name: string;
    nakshatra_localized: string;
    nakshatra_pada: number;
    house: number | null;
    is_retrograde: boolean;
    status: string;
  }>;
  d1_chart: {
    chart_id: "d1";
    title: string;
    subtitle: string;
    lagna_sign_number: number | null;
    uncertainty_note: string | null;
    placements_by_sign: Record<
      string,
      {
        sign_number: number;
        sign_name: string;
        house_number: number | null;
        is_lagna: boolean;
        planets: Array<{
          key: PlanetKey;
          label: string;
          is_retrograde: boolean;
          degree: string;
        }>;
      }
    >;
  };
  d9_chart: {
    chart_id: "d9";
    title: string;
    subtitle: string;
    lagna_sign_number: number | null;
    uncertainty_note: string | null;
    placements_by_sign: Record<
      string,
      {
        sign_number: number;
        sign_name: string;
        house_number: number | null;
        is_lagna: boolean;
        planets: Array<{
          key: PlanetKey;
          label: string;
          is_retrograde: boolean;
          degree: string;
        }>;
      }
    >;
  };
  panchanga: Array<{
    key: "vara" | "tithi" | "nakshatra" | "yoga" | "karana";
    label: string;
    value: string;
    localized_value: string;
    summary: string;
    methodology: string;
    extra: Record<string, string>;
  }>;
  vimshottari_dasha: {
    birth_balance_formatted: string;
    current_mahadasha: string | null;
    current_antardasha: string | null;
    year_length_days: number;
    periods: Array<{
      planet: string;
      sanskrit_name: string;
      start_date_iso: string;
      end_date_iso: string;
      duration_years: number;
      is_current: boolean;
      progress_percent: number | null;
      sub_periods: Array<{
        mahadasha_planet: string;
        antardasha_planet: string;
        label: string;
        start_date_iso: string;
        end_date_iso: string;
        is_current: boolean;
      }>;
    }>;
  };
  uncertainty_warnings: Array<{ code: string; severity: string; message: string }>;
}

function mapChartPlacements(
  raw: Record<
    string,
    {
      sign_number: number;
      sign_name: string;
      house_number: number | null;
      is_lagna: boolean;
      planets: Array<{
        key: PlanetKey;
        label: string;
        is_retrograde: boolean;
        degree: string;
      }>;
    }
  >
): Record<number, ChartHousePlacement> {
  const mapped: Record<number, ChartHousePlacement> = {};
  for (const cell of Object.values(raw)) {
    mapped[cell.sign_number] = {
      signNumber: cell.sign_number,
      signName: cell.sign_name,
      houseNumber: cell.house_number ?? undefined,
      isLagna: cell.is_lagna,
      planets: cell.planets.map((p) => ({
        key: p.key,
        label: p.label,
        isRetrograde: p.is_retrograde,
        degree: p.degree,
      })),
    };
  }
  return mapped;
}

/**
 * Calls the real Python FastAPI astronomical & Vedic astrology engine.
 * NEVER silently falls back to demonstration data on API failure.
 */
export async function generateHoroscopePreview(
  values: BirthDetailsFormValues
): Promise<HoroscopeReportResponse> {
  if (!values.birthplace) {
    throw new Error(
      "Please select a verified birthplace from the dropdown suggestions so coordinates and historical timezone can be resolved."
    );
  }

  const placeLabel = `${values.birthplace.name}, ${values.birthplace.state}, ${values.birthplace.country}`;
  const payload = {
    full_name: values.fullName.trim(),
    birth_date: values.birthDate.trim(),
    birth_time: to24HourTime(values),
    birth_time_accuracy: values.birthTimeAccuracy,
    latitude: values.birthplace.latitude,
    longitude: values.birthplace.longitude,
    timezone: values.birthplace.timezone,
    place_name: placeLabel,
    report_language: values.reportLanguage,
    chart_style: values.chartStyle,
    ayanamsa: "lahiri",
    house_system: "whole_sign",
    node_type: values.nodeType === "true" ? "true" : "mean",
  };

  const res = await fetch(`${API_BASE}/api/v1/horoscope/calculate`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let message = `Calculation engine returned HTTP ${res.status}.`;
    try {
      const errBody = (await res.json()) as { detail?: string };
      if (errBody?.detail) message = errBody.detail;
    } catch {
      // keep default message
    }
    throw new Error(message);
  }

  const data = (await res.json()) as BackendHoroscopeResponse;
  const bp = data.birth_profile;
  const isTimeUnknown = values.birthTimeAccuracy === "unknown";

  return {
    mode: "live-engine",
    engineVersion: `${data.metadata.engine_name} v${data.metadata.engine_version} · ${data.metadata.ephemeris_version} · Lahiri ${data.metadata.ayanamsa_dms}`,
    disclaimer:
      "Astronomical longitudes, Panchanga, D1/D9 charts, and Vimshottari Dasha periods below are calculated live using Skyfield and NASA JPL DE440s ephemeris. Narrative Yoga/Dosha and life-area interpretations remain marked pending rule-engine verification rather than fabricated.",
    generatedAtIso: data.metadata.calculation_timestamp_utc,
    language: data.report_language,
    preferredChartStyle: data.chart_style,
    subject: values,
    keyProfile: [
      {
        id: "rashi",
        label: "Janma Rashi",
        value: values.reportLanguage === "en" ? bp.janma_rashi : bp.janma_rashi_localized,
        subtitle: `Moon sign · Lord: ${bp.rashi_lord}`,
      },
      {
        id: "nakshatra",
        label: "Nakshatra",
        value: values.reportLanguage === "en" ? bp.nakshatra : bp.nakshatra_localized,
        subtitle: `Lord: ${bp.nakshatra_lord}`,
      },
      {
        id: "pada",
        label: "Nakshatra Pada",
        value: `Pada ${bp.nakshatra_pada}`,
        subtitle: `${bp.nakshatra} quarter`,
      },
      {
        id: "lagna",
        label: "Lagna",
        value: isTimeUnknown
          ? "Unavailable"
          : (values.reportLanguage === "en" ? bp.lagna : bp.lagna_localized) || "Unavailable",
        subtitle: isTimeUnknown
          ? "Requires birth time"
          : `Degree: ${bp.lagna_degree_dms || "—"}`,
      },
      {
        id: "rashiLord",
        label: "Rashi Lord",
        value: bp.rashi_lord,
        subtitle: "Planetary ruler of Moon sign",
      },
      {
        id: "mahadasha",
        label: "Current Mahadasha",
        value: data.vimshottari_dasha.current_mahadasha || "Unavailable",
        subtitle: data.vimshottari_dasha.current_antardasha
          ? `Antardasha: ${data.vimshottari_dasha.current_antardasha}`
          : "Vimshottari cycle",
      },
    ],
    janmaVivaraalu: {
      leftColumn: [
        { label: "Name", value: data.full_name },
        { label: "Date of Birth", value: data.birth_date },
        { label: "Birth Time", value: data.birth_time_display },
        { label: "Birthplace", value: data.place_name || placeLabel },
        { label: "Timezone", value: `${data.timezone_info.timezone_id} (${data.timezone_info.utc_offset_formatted})` },
        { label: "Weekday", value: values.reportLanguage === "en" ? bp.weekday : bp.weekday_localized },
        { label: "Janma Rashi", value: bp.janma_rashi },
        { label: "Rashi Lord", value: bp.rashi_lord },
        { label: "Nakshatra", value: bp.nakshatra },
        { label: "Nakshatra Pada", value: String(bp.nakshatra_pada) },
        { label: "Nakshatra Lord", value: bp.nakshatra_lord },
        {
          label: "Lagna",
          value: bp.lagna ? `${bp.lagna} (${bp.lagna_degree_dms})` : "Unavailable without birth time",
          isUnavailable: !bp.lagna,
        },
        {
          label: "Lagna Lord",
          value: bp.lagna_lord || "Unavailable without birth time",
          isUnavailable: !bp.lagna_lord,
        },
      ],
      rightColumn: [
        { label: "Ayanamsa (Lahiri)", value: data.metadata.ayanamsa_dms },
        { label: "Tithi", value: bp.tithi },
        { label: "Paksha", value: bp.paksha },
        { label: "Yoga", value: bp.yoga },
        { label: "Karana", value: bp.karana },
        { label: "Masa", value: "Pending regional convention", isUnavailable: true },
        { label: "Samvatsara", value: "Pending regional convention", isUnavailable: true },
        { label: "Gana", value: bp.gana },
        { label: "Yoni", value: bp.yoni },
        { label: "Nadi", value: bp.nadi },
        { label: "Mahadasha", value: data.vimshottari_dasha.current_mahadasha || "Unavailable" },
        { label: "Antardasha", value: data.vimshottari_dasha.current_antardasha || "Unavailable" },
        { label: "Lunar Node Mode", value: data.metadata.node_type === "true" ? "True (Osculating)" : "Mean Node" },
      ],
    },
    charts: {
      d1: {
        id: "d1",
        title: data.d1_chart.title,
        subtitle: data.d1_chart.subtitle,
        lagnaSignNumber: data.d1_chart.lagna_sign_number ?? 1,
        placementsBySign: mapChartPlacements(data.d1_chart.placements_by_sign),
        note: data.d1_chart.uncertainty_note || "Calculated using Skyfield + NASA JPL DE440s (Lahiri, Whole Sign).",
      },
      d9: {
        id: "d9",
        title: data.d9_chart.title,
        subtitle: data.d9_chart.subtitle,
        lagnaSignNumber: data.d9_chart.lagna_sign_number ?? 1,
        placementsBySign: mapChartPlacements(data.d9_chart.placements_by_sign),
        note: data.d9_chart.uncertainty_note || "Parashara D9 Navamsa (3°20' per segment; Fire/Earth/Air/Water starts).",
      },
      futureDivisionalCharts: [
        { code: "D2", name: "Hora Chart", status: "Future engine slot" },
        { code: "D3", name: "Drekkana Chart", status: "Future engine slot" },
        { code: "D7", name: "Saptamsa Chart", status: "Future engine slot" },
        { code: "D10", name: "Dashamsa Chart", status: "Future engine slot" },
        { code: "D12", name: "Dwadasamsa Chart", status: "Future engine slot" },
      ],
    },
    planetaryPositions: data.planetary_positions.map((p) => ({
      key: p.key,
      symbol: p.symbol,
      planet: values.reportLanguage === "en" ? p.name : p.localized_name,
      sanskritName: p.sanskrit_name,
      zodiacSign: values.reportLanguage === "en" ? p.rashi_name : p.rashi_localized,
      longitude: p.sidereal_dms,
      nakshatra: values.reportLanguage === "en" ? p.nakshatra_name : p.nakshatra_localized,
      pada: p.nakshatra_pada,
      house: p.house ?? 0,
      status: p.status,
      statusTone: p.is_retrograde ? "info" : "positive",
    })),
    panchanga: data.panchanga.map((el) => ({
      key: el.key,
      label: el.label,
      sanskritTerm: el.extra.sanskrit || el.extra.paksha || "Birth instant",
      value: values.reportLanguage === "en" ? el.value : el.localized_value,
      summary: el.summary,
      traditionalDetail: el.methodology,
      ruler: el.extra.lord ? `Lord: ${el.extra.lord}` : undefined,
    })),
    dasha: {
      birthBalance: `${data.vimshottari_dasha.birth_balance_formatted} remaining`,
      currentMahadasha: data.vimshottari_dasha.current_mahadasha || "Unavailable",
      currentAntardasha: data.vimshottari_dasha.current_antardasha || "Unavailable",
      periods: data.vimshottari_dasha.periods.map((m) => ({
        id: m.planet.toLowerCase(),
        planet: m.planet,
        sanskritPlanet: m.sanskrit_name,
        startDate: m.start_date_iso,
        endDate: m.end_date_iso,
        duration: `${m.duration_years.toFixed(2)} yrs`,
        isCurrent: m.is_current,
        progressPercent: m.progress_percent ?? undefined,
        themeNote: `Calculated using ${data.vimshottari_dasha.year_length_days} days/year Gregorian convention (BPHS Ch. 46).`,
        subPeriods: m.sub_periods.map((sub) => ({
          planet: sub.label,
          startDate: sub.start_date_iso,
          endDate: sub.end_date_iso,
          isCurrent: sub.is_current,
        })),
      })),
    },
    personality: [
      {
        id: "personality-soon",
        category: "COMING SOON",
        title: "Personality Analysis",
        paragraphs: [
          "Personalized narrative interpretations based on verified classical texts are coming soon. No sample or placeholder predictions are shown here.",
        ],
        basisTag: "Coming soon · Requires reviewed interpretation engine",
      },
    ],
    yogasAndDoshas: [
      {
        id: "registry-pending",
        name: "Yogas & Doshas Evaluation",
        type: "Yoga",
        status: "Coming soon",
        statusTone: "neutral",
        traditionalMeaning:
          "Classical rule definitions (Gajakesari, Budhaditya, Kuja/Manglik Parihara) are documented in the backend rule registry.",
        applicableConditions:
          "Automated evaluation will be enabled once every regional convention and Parihara exception is verified.",
        exceptions: "No unverified rules are presented as calculated facts.",
        sourceInfo: "MERU ASTRO Traditional Rule Registry",
      },
    ],
    lifeInterpretations: [
      {
        id: "career",
        area: "CAREER",
        title: "Career & Vocation",
        overview: "Coming soon — source-backed career interpretations will appear here once the interpretation engine is verified.",
        traditionalGuidance: "No sample or fabricated predictions are shown.",
        engineSlotNote: "Coming soon",
      },
      {
        id: "relationships",
        area: "RELATIONSHIPS",
        title: "Relationships & Partnership",
        overview: "Coming soon — balanced relationship interpretations grounded in D1 and D9 Navamsa placements.",
        traditionalGuidance: "No sample or fabricated predictions are shown.",
        engineSlotNote: "Coming soon",
      },
      {
        id: "wellbeing",
        area: "WELLBEING",
        title: "Wellbeing & Personal Growth",
        overview: "Coming soon — reflective wellbeing insights based on verified traditional factors.",
        traditionalGuidance: "Not medical advice. No sample predictions are shown.",
        engineSlotNote: "Coming soon",
      },
    ],
    methodology: {
      ayanamsa: `Lahiri / Chitrapaksha (${data.metadata.ayanamsa_dms})`,
      houseSystem: data.metadata.house_system,
      nodeType: data.metadata.node_type === "true" ? "True (Osculating) Node" : "Mean Node",
      limitations: [
        ...data.uncertainty_warnings.map((w) => w.message),
        "Vara is reported using the civil local weekday; sunrise-to-sunrise Vedic Vara shifts at local sunrise.",
        "Astrology is a traditional cultural and reflective practice, not a scientifically established predictive method.",
      ],
    },
  };
}

export interface ServerPdfRequest {
  report: HoroscopeReportResponse;
  paperSize: "A4";
  orientation: "portrait";
}
