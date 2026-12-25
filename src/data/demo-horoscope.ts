import type { BirthDetailsFormValues } from "@/types/birth-details";
import type {
  ChartHousePlacement,
  HoroscopeReportResponse,
} from "@/types/horoscope-report";
import { formatBirthTimeDisplay } from "@/lib/api/horoscope-client";

const SIGN_NAMES = [
  "",
  "Aries (Mesha)",
  "Taurus (Vrishabha)",
  "Gemini (Mithuna)",
  "Cancer (Karka)",
  "Leo (Simha)",
  "Virgo (Kanya)",
  "Libra (Tula)",
  "Scorpio (Vrishchika)",
  "Sagittarius (Dhanu)",
  "Capricorn (Makara)",
  "Aquarius (Kumbha)",
  "Pisces (Meena)",
];

function createEmptyPlacements(lagnaSign: number): Record<number, ChartHousePlacement> {
  const map: Record<number, ChartHousePlacement> = {};
  for (let s = 1; s <= 12; s++) {
    const houseNumber = ((s - lagnaSign + 12) % 12) + 1;
    map[s] = {
      signNumber: s,
      signName: SIGN_NAMES[s],
      houseNumber,
      isLagna: s === lagnaSign,
      planets: [],
    };
  }
  return map;
}

/**
 * Sample D1 Rashi chart — DEMONSTRATION ONLY.
 * Does NOT calculate placements from the user's birth date/time.
 */
function buildSampleD1Chart(lagnaSign = 10) {
  const placements = createEmptyPlacements(lagnaSign);

  placements[10].planets.push({ key: "Ve", label: "Ve", degree: "18°" });
  placements[11].planets.push({ key: "Su", label: "Su", degree: "06°" });
  placements[11].planets.push({ key: "Me", label: "Me", degree: "22°" });
  placements[12].planets.push({ key: "Sa", label: "Sa", degree: "14°" });
  placements[12].planets.push({ key: "Ke", label: "Ke", degree: "09°" });
  placements[4].planets.push({ key: "Mo", label: "Mo", degree: "16°" });
  placements[6].planets.push({ key: "Ra", label: "Ra", degree: "09°" });
  placements[7].planets.push({ key: "Ma", label: "Ma", degree: "24°" });
  placements[9].planets.push({ key: "Ju", label: "Ju", isRetrograde: true, degree: "11°" });

  return {
    id: "d1" as const,
    title: "D1 Rashi Kundali",
    subtitle: "Sample Birth Chart (Visual Demonstration Only)",
    lagnaSignNumber: lagnaSign,
    placementsBySign: placements,
    note: "Sample planetary distribution shown purely to demonstrate South, North, and East Indian SVG chart layouts.",
  };
}

/**
 * Sample D9 Navamsa chart — DEMONSTRATION ONLY.
 */
function buildSampleD9Chart(lagnaSign = 2) {
  const placements = createEmptyPlacements(lagnaSign);

  placements[2].planets.push({ key: "Mo", label: "Mo", degree: "—" });
  placements[3].planets.push({ key: "Ju", label: "Ju", degree: "—" });
  placements[5].planets.push({ key: "Su", label: "Su", degree: "—" });
  placements[6].planets.push({ key: "Ve", label: "Ve", degree: "—" });
  placements[6].planets.push({ key: "Ke", label: "Ke", degree: "—" });
  placements[8].planets.push({ key: "Sa", label: "Sa", degree: "—" });
  placements[10].planets.push({ key: "Me", label: "Me", degree: "—" });
  placements[11].planets.push({ key: "Ma", label: "Ma", degree: "—" });
  placements[12].planets.push({ key: "Ra", label: "Ra", degree: "—" });

  return {
    id: "d9" as const,
    title: "D9 Navamsa Kundali",
    subtitle: "Sample Divisional Chart (Visual Demonstration Only)",
    lagnaSignNumber: lagnaSign,
    placementsBySign: placements,
    note: "Navamsa layout placeholder ready for live divisional chart computation from Python FastAPI.",
  };
}

export const DEFAULT_BIRTH_DETAILS: BirthDetailsFormValues = {
  fullName: "",
  countryCode: "IN",
  countryName: "India",
  birthplaceQuery: "",
  birthplace: null,
  birthDate: "",
  timeFormat: "12h",
  birthHour: "06",
  birthMinute: "30",
  birthPeriod: "AM",
  birthTimeAccuracy: "exact",
  gender: "",
  reportLanguage: "en",
  chartStyle: "south",
  email: "",
  dialCode: "+91",
  mobileNumber: "",
  ayanamsa: "lahiri",
  houseSystem: "whole_sign",
  nodeType: "mean",
};

export function buildDemoHoroscopeReport(
  subject: BirthDetailsFormValues
): HoroscopeReportResponse {
  const isTimeUnknown = subject.birthTimeAccuracy === "unknown";
  const formattedTime = formatBirthTimeDisplay(subject);
  const placeLabel = subject.birthplace
    ? `${subject.birthplace.name}, ${subject.birthplace.state}, ${subject.birthplace.country}`
    : subject.birthplaceQuery || "Not provided";

  const ayanamsaMap: Record<BirthDetailsFormValues["ayanamsa"], string> = {
    lahiri: "Chitrapaksha / Lahiri (Default)",
    raman: "B. V. Raman",
    kp: "Krishnamurti Paddhati (KP)",
  };

  const houseMap: Record<BirthDetailsFormValues["houseSystem"], string> = {
    whole_sign: "Whole Sign (Rashi Chakra)",
    equal: "Equal House",
    placidus: "Placidus (Sripati / KP)",
  };

  const nodeMap: Record<BirthDetailsFormValues["nodeType"], string> = {
    mean: "Mean Node (Rahu/Ketu)",
    true: "True Node (Rahu/Ketu)",
  };

  return {
    mode: "frontend-demo",
    engineVersion: "UI Preview v0.1 (Python FastAPI pending)",
    disclaimer:
      "This is a frontend UI/UX demonstration report. Personal birth details you entered are rendered locally in your browser session. Planetary longitudes, Panchanga values, Lagna, Dasha periods, and interpretive cards use clearly labeled sample data until the verified astrology calculation engine is connected.",
    generatedAtIso: new Date().toISOString(),
    language: subject.reportLanguage,
    preferredChartStyle: subject.chartStyle,
    subject,
    keyProfile: [
      {
        id: "rashi",
        label: "Janma Rashi",
        value: "Karka (Sample)",
        subtitle: "Moon Sign · Demo preview",
      },
      {
        id: "nakshatra",
        label: "Nakshatra",
        value: "Pushya (Sample)",
        subtitle: "Birth star · Demo preview",
      },
      {
        id: "pada",
        label: "Nakshatra Pada",
        value: "Pada 2 (Sample)",
        subtitle: "Quarter · Demo preview",
      },
      {
        id: "lagna",
        label: "Lagna (Ascendant)",
        value: isTimeUnknown ? "Unavailable" : "Makara (Sample)",
        subtitle: isTimeUnknown
          ? "Requires birth time"
          : "Rising sign · Demo preview",
      },
      {
        id: "rashiLord",
        label: "Rashi Lord",
        value: "Chandra (Sample)",
        subtitle: "Moon · Demo preview",
      },
      {
        id: "mahadasha",
        label: "Current Mahadasha",
        value: "Budha (Sample)",
        subtitle: "Mercury period · Demo preview",
      },
    ],
    janmaVivaraalu: {
      leftColumn: [
        { label: "Name", value: subject.fullName || "Guest" },
        { label: "Date of Birth", value: subject.birthDate || "Not provided" },
        { label: "Birth Time", value: formattedTime },
        { label: "Birthplace", value: placeLabel },
        {
          label: "Weekday",
          value: "Pending engine (Sample: Friday)",
          isDemoValue: true,
        },
        {
          label: "Janma Rashi",
          value: "Karka / Cancer (Sample)",
          isDemoValue: true,
        },
        { label: "Rashi Lord", value: "Chandra / Moon (Sample)", isDemoValue: true },
        { label: "Nakshatra", value: "Pushya (Sample)", isDemoValue: true },
        { label: "Nakshatra Pada", value: "2 (Sample)", isDemoValue: true },
        { label: "Nakshatra Lord", value: "Shani / Saturn (Sample)", isDemoValue: true },
        {
          label: "Lagna",
          value: isTimeUnknown
            ? "Unavailable without birth time"
            : "Makara / Capricorn (Sample)",
          isUnavailable: isTimeUnknown,
          isDemoValue: !isTimeUnknown,
        },
        {
          label: "Lagna Lord",
          value: isTimeUnknown
            ? "Unavailable without birth time"
            : "Shani / Saturn (Sample)",
          isUnavailable: isTimeUnknown,
          isDemoValue: !isTimeUnknown,
        },
      ],
      rightColumn: [
        { label: "Tithi", value: "Shukla Panchami (Sample)", isDemoValue: true },
        { label: "Yoga", value: "Siddha (Sample)", isDemoValue: true },
        { label: "Karana", value: "Bava (Sample)", isDemoValue: true },
        { label: "Paksha", value: "Shukla Paksha (Sample)", isDemoValue: true },
        { label: "Masa", value: "Magha (Sample)", isDemoValue: true },
        { label: "Samvatsara", value: "Pending engine", isUnavailable: true },
        { label: "Gana", value: "Deva (Sample)", isDemoValue: true },
        { label: "Yoni", value: "Mesha (Sample)", isDemoValue: true },
        { label: "Nadi", value: "Madhya (Sample)", isDemoValue: true },
        {
          label: "Mahadasha",
          value: "Budha / Mercury (Sample)",
          isDemoValue: true,
        },
        {
          label: "Antardasha",
          value: "Shukra / Venus (Sample)",
          isDemoValue: true,
        },
      ],
    },
    charts: {
      d1: buildSampleD1Chart(10),
      d9: buildSampleD9Chart(2),
      futureDivisionalCharts: [
        { code: "D2", name: "Hora Chart", status: "Future engine slot" },
        { code: "D3", name: "Drekkana Chart", status: "Future engine slot" },
        { code: "D7", name: "Saptamsa Chart", status: "Future engine slot" },
        { code: "D10", name: "Dashamsa Chart", status: "Future engine slot" },
        { code: "D12", name: "Dwadasamsa Chart", status: "Future engine slot" },
      ],
    },
    planetaryPositions: [
      {
        key: "Su",
        symbol: "☉",
        planet: "Sun",
        sanskritName: "Surya",
        zodiacSign: "Aquarius (Sample)",
        longitude: "06° 14' 22\"",
        nakshatra: "Dhanishta",
        pada: 4,
        house: 2,
        status: "Sample",
        statusTone: "neutral",
      },
      {
        key: "Mo",
        symbol: "☽",
        planet: "Moon",
        sanskritName: "Chandra",
        zodiacSign: "Cancer (Sample)",
        longitude: "16° 08' 11\"",
        nakshatra: "Pushya",
        pada: 4,
        house: 7,
        status: "Own Sign (Sample)",
        statusTone: "positive",
      },
      {
        key: "Ma",
        symbol: "♂",
        planet: "Mars",
        sanskritName: "Mangala",
        zodiacSign: "Libra (Sample)",
        longitude: "24° 41' 05\"",
        nakshatra: "Vishakha",
        pada: 2,
        house: 10,
        status: "Sample",
        statusTone: "neutral",
      },
      {
        key: "Me",
        symbol: "☿",
        planet: "Mercury",
        sanskritName: "Budha",
        zodiacSign: "Aquarius (Sample)",
        longitude: "22° 05' 49\"",
        nakshatra: "Purva Bhadrapada",
        pada: 1,
        house: 2,
        status: "Sample",
        statusTone: "neutral",
      },
      {
        key: "Ju",
        symbol: "♃",
        planet: "Jupiter",
        sanskritName: "Guru",
        zodiacSign: "Sagittarius (Sample)",
        longitude: "11° 32' 18\"",
        nakshatra: "Mula",
        pada: 4,
        house: 12,
        status: "Retrograde (Sample)",
        statusTone: "info",
      },
      {
        key: "Ve",
        symbol: "♀",
        planet: "Venus",
        sanskritName: "Shukra",
        zodiacSign: "Capricorn (Sample)",
        longitude: "18° 50' 04\"",
        nakshatra: "Shravana",
        pada: 3,
        house: 1,
        status: "Sample",
        statusTone: "neutral",
      },
      {
        key: "Sa",
        symbol: "♄",
        planet: "Saturn",
        sanskritName: "Shani",
        zodiacSign: "Pisces (Sample)",
        longitude: "14° 19' 33\"",
        nakshatra: "Uttara Bhadrapada",
        pada: 4,
        house: 3,
        status: "Sample",
        statusTone: "neutral",
      },
      {
        key: "Ra",
        symbol: "☊",
        planet: "Rahu",
        sanskritName: "Rahu (North Node)",
        zodiacSign: "Virgo (Sample)",
        longitude: "09° 27' 40\"",
        nakshatra: "Uttara Phalguni",
        pada: 4,
        house: 9,
        status: "Mean (Sample)",
        statusTone: "neutral",
      },
      {
        key: "Ke",
        symbol: "☋",
        planet: "Ketu",
        sanskritName: "Ketu (South Node)",
        zodiacSign: "Pisces (Sample)",
        longitude: "09° 27' 40\"",
        nakshatra: "Uttara Bhadrapada",
        pada: 2,
        house: 3,
        status: "Mean (Sample)",
        statusTone: "neutral",
      },
    ],
    panchanga: [
      {
        key: "vara",
        label: "Vara",
        sanskritTerm: "Day of Week",
        value: "Pending engine",
        summary: "Vedic solar day measured from local sunrise to next sunrise.",
        traditionalDetail:
          "Unlike midnight-based civil weekdays, traditional Jyotisha calculates Vara using exact sunrise at the birth coordinates. This slot will populate automatically once the Python engine connects.",
        ruler: "Ruled by its corresponding Graha",
      },
      {
        key: "tithi",
        label: "Tithi",
        sanskritTerm: "Lunar Day",
        value: "Shukla Panchami (Sample)",
        summary: "Angular phase relationship between Sun and Moon in 12° steps.",
        traditionalDetail:
          "In classical Panchanga, Tithi reflects emotional tone, receptivity, and rhythm of activity at the time of birth. Sample placeholder displayed for layout preview.",
        ruler: "Sample Paksha: Shukla (Waxing)",
      },
      {
        key: "nakshatra",
        label: "Nakshatra",
        sanskritTerm: "Lunar Mansion",
        value: "Pushya (Sample)",
        summary: "One of 27 sidereal segments of the ecliptic occupied by the Moon.",
        traditionalDetail:
          "The birth Nakshatra anchors the Vimshottari Dasha sequence and provides traditional symbolic context for temperament and learning style.",
        ruler: "Sample Pada: 2 · Lord: Saturn",
      },
      {
        key: "yoga",
        label: "Yoga",
        sanskritTerm: "Luni-Solar Yoga",
        value: "Siddha (Sample)",
        summary: "Combined longitudinal sum of the Sun and Moon.",
        traditionalDetail:
          "The 27 Panchanga Yogas describe classical qualities of coordination and effort. This entry is a visual demonstration placeholder.",
      },
      {
        key: "karana",
        label: "Karana",
        sanskritTerm: "Half Lunar Day",
        value: "Bava (Sample)",
        summary: "Half of a Tithi, spanning 6° of Sun–Moon angular separation.",
        traditionalDetail:
          "Karanas refine the action-oriented quality of a Tithi in traditional almanac references. Exact values will compute from ephemeris data.",
      },
    ],
    dasha: {
      birthBalance: "Sample balance: Shani (Saturn) · 6 Years, 4 Months (Demo)",
      currentMahadasha: "Budha (Mercury) — Sample",
      currentAntardasha: "Shukra (Venus) — Sample",
      periods: [
        {
          id: "shani",
          planet: "Saturn",
          sanskritPlanet: "Shani Mahadasha",
          startDate: "Sample: Birth",
          endDate: "Sample: Year +6",
          duration: "19 Years (Full Cycle)",
          themeNote: "Placeholder slot for birth Dasha balance and foundational years.",
        },
        {
          id: "budha",
          planet: "Mercury",
          sanskritPlanet: "Budha Mahadasha",
          startDate: "Sample: 2018",
          endDate: "Sample: 2035",
          duration: "17 Years",
          isCurrent: true,
          progressPercent: 48,
          themeNote:
            "Sample active period illustrating how the horizontal progress bar and nested Antardasha sub-periods appear once live calculations are connected.",
          subPeriods: [
            { planet: "Budha / Budha", startDate: "Sample: 2018", endDate: "Sample: 2020" },
            { planet: "Budha / Ketu", startDate: "Sample: 2020", endDate: "Sample: 2021" },
            {
              planet: "Budha / Shukra",
              startDate: "Sample: 2021",
              endDate: "Sample: 2024",
              isCurrent: true,
            },
            { planet: "Budha / Surya", startDate: "Sample: 2024", endDate: "Sample: 2025" },
            { planet: "Budha / Chandra", startDate: "Sample: 2025", endDate: "Sample: 2026" },
          ],
        },
        {
          id: "ketu",
          planet: "Ketu",
          sanskritPlanet: "Ketu Mahadasha",
          startDate: "Sample: 2035",
          endDate: "Sample: 2042",
          duration: "7 Years",
          themeNote: "Future period timeline slot — populated from live ephemeris data.",
        },
        {
          id: "shukra",
          planet: "Venus",
          sanskritPlanet: "Shukra Mahadasha",
          startDate: "Sample: 2042",
          endDate: "Sample: 2062",
          duration: "20 Years",
          themeNote: "Future period timeline slot — populated from live ephemeris data.",
        },
      ],
    },
    personality: [
      {
        id: "nature",
        category: "NATURE & PERSONALITY",
        title: "Core Temperament",
        paragraphs: [
          "This editorial card demonstrates how MERU ASTRO will present structured, respectful, and source-grounded reflections derived from your Lagna, Moon sign, and birth Nakshatra once connected to the astrology engine.",
          "Traditional Vedic astrology views personality as an interplay of tendencies rather than fixed labels. No personalized claims are generated in this frontend preview.",
        ],
        basisTag: "Sample layout · Traditional reflection",
      },
      {
        id: "strengths",
        category: "STRENGTHS & CHALLENGES",
        title: "Natural Strengths & Growth Edges",
        paragraphs: [
          "Strengths slot: Designed to summarize classical indicators linked to steadiness, curiosity, analytical clarity, and creative expression based on verified planetary dignity and house placements.",
          "Challenges slot: Calmly highlights areas that benefit from mindful balance—such as overthinking, pacing commitments, or communication timing—never fatalistic warnings.",
        ],
        basisTag: "Pending engine verification · Balanced reflection",
      },
      {
        id: "emotions",
        category: "EMOTIONAL CHARACTERISTICS",
        title: "Inner Rhythm & Sensitivity",
        paragraphs: [
          "In Jyotisha traditions, Chandra (the Moon) symbolizes emotional processing and memory. This section will provide calm, nuanced commentary when live calculations are enabled.",
        ],
        basisTag: "Sample layout · Moon-sign slot",
      },
      {
        id: "communication",
        category: "COMMUNICATION",
        title: "Expression & Dialogue",
        paragraphs: [
          "Prepared for interpretations grounded in the 2nd and 3rd houses and Budha (Mercury) placement—helping readers reflect on listening, writing, and interpersonal clarity.",
        ],
        basisTag: "Sample layout · Budha slot",
      },
      {
        id: "factors",
        category: "TRADITIONAL BIRTH FACTORS",
        title: "Panchanga & Nakshatra Themes",
        paragraphs: [
          "Highlights how Tithi, Vara, Nakshatra, and Gana are traditionally described in classical reference texts, kept clearly distinct from scientifically established findings.",
        ],
        basisTag: "Cultural tradition · Not scientific fact",
      },
      {
        id: "growth",
        category: "PERSONAL GROWTH",
        title: "Reflective Focus Areas",
        paragraphs: [
          "Actionable self-reflection prompts encouraging balance, patience, and intentional habit building—never fear-based predictions or fatalistic warnings.",
        ],
        basisTag: "Wellness & reflection slot",
      },
    ],
    yogasAndDoshas: [
      {
        id: "gajakesari",
        name: "Gajakesari Yoga (Sample Layout)",
        type: "Yoga",
        status: "Demo Slot · Pending Check",
        statusTone: "positive",
        traditionalMeaning:
          "Traditionally associated with thoughtfulness, resilience, and steady reputation when Jupiter occupies an angular house (Kendra) from the Moon.",
        applicableConditions:
          "Checked between Jupiter and Moon positions in the sidereal D1 chart.",
        exceptions:
          "Classical texts evaluate combustion, debilitation, and malefic aspects before weighing prominence.",
        sourceInfo: "Classical reference framework (Brihat Parashara Hora Shastra)",
      },
      {
        id: "budhaditya",
        name: "Budhaditya Yoga (Sample Layout)",
        type: "Yoga",
        status: "Demo Slot · Pending Check",
        statusTone: "neutral",
        traditionalMeaning:
          "Linked in traditional literature to intellectual curiosity, articulation, and skill in structured communication.",
        applicableConditions:
          "Evaluates conjunction of Sun and Mercury within the same zodiac sign.",
        exceptions:
          "Proximity of Mercury to the Sun (combustion degree) is traditionally assessed for nuance.",
        sourceInfo: "Classical Jyotisha reference framework",
      },
      {
        id: "kuja-dosha",
        name: "Manglik / Kuja Reference Check (Sample)",
        type: "Dosha",
        status: "Neutral Check · Pending Engine",
        statusTone: "info",
        traditionalMeaning:
          "A commonly referenced placement check of Mars relative to Lagna, Moon, and Venus. Presented neutrally as a traditional interpretive factor rather than a negative warning.",
        applicableConditions:
          "Evaluated across multiple reference points and regional conventions once exact birth time is available.",
        exceptions:
          "Traditional texts list numerous cancellation factors (Parihara), including own-sign placement, benefic aspects, and age context.",
        sourceInfo: "Regional Panchanga & classical Parihara framework",
      },
    ],
    lifeInterpretations: [
      {
        id: "education",
        area: "EDUCATION",
        title: "Learning & Academic Focus",
        overview:
          "UI slot prepared for classical 4th, 5th, and 9th house reflections covering study styles, curiosity, and skill acquisition.",
        traditionalGuidance:
          "Live source-supported commentary will appear here after FastAPI engine integration.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
      {
        id: "career",
        area: "CAREER",
        title: "Vocation & Work Environment",
        overview:
          "Prepared for 10th house (Karma Bhava) and D10 Dashamsa insights focusing on collaboration, leadership styles, and sustained craft.",
        traditionalGuidance:
          "Presented as reflective context rather than deterministic career prescription.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
      {
        id: "business",
        area: "BUSINESS",
        title: "Independent Ventures & Partnerships",
        overview:
          "Structured space for 7th and 11th house indicators relating to negotiation, stewardship, and long-term alliances.",
        traditionalGuidance: "Live content connects in Phase 2 backend rollout.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
      {
        id: "relationships",
        area: "RELATIONSHIPS",
        title: "Connection & Partnership Values",
        overview:
          "Prepared for balanced reflections centered on Venus, Moon, and D9 Navamsa placements.",
        traditionalGuidance: "Always framed respectfully without fear-based language.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
      {
        id: "family",
        area: "FAMILY",
        title: "Home & Shared Roots",
        overview:
          "Structured section for 2nd and 4th house traditional themes connected to belonging, heritage, and domestic harmony.",
        traditionalGuidance: "Pending verified engine calculations.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
      {
        id: "finance",
        area: "FINANCIAL HABITS",
        title: "Saving & Stewardship Tendencies",
        overview:
          "Prepared for reflective discussion of spending patterns and planning discipline (not financial advice).",
        traditionalGuidance:
          "Always consult qualified professionals for financial decisions.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
      {
        id: "development",
        area: "PERSONAL DEVELOPMENT",
        title: "Wellbeing & Long-Term Balance",
        overview:
          "Calm closing reflections integrating traditional timing themes with mindful daily routines.",
        traditionalGuidance: "Pending verified engine calculations.",
        engineSlotNote: "Awaiting live ephemeris + rule engine",
      },
    ],
    methodology: {
      ayanamsa: ayanamsaMap[subject.ayanamsa],
      houseSystem: houseMap[subject.houseSystem],
      nodeType: nodeMap[subject.nodeType],
      limitations: [
        "This report is a frontend design prototype and does not contain verified astronomical ephemeris calculations.",
        "When birth time is marked Unknown, rising-sign (Lagna), house cusps, and time-sensitive divisional charts remain unavailable rather than estimated with a fabricated time.",
        "Astrology is a traditional cultural and reflective practice, not a scientifically established predictive method.",
        "Future production reports will be calculated using a dedicated Python FastAPI engine with historical timezone resolution.",
      ],
    },
  };
}
