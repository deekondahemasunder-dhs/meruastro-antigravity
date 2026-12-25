import type { BirthDetailsFormValues, ChartStyle, ReportLanguage } from "./birth-details";

export type PlanetKey =
  | "Su"
  | "Mo"
  | "Ma"
  | "Me"
  | "Ju"
  | "Ve"
  | "Sa"
  | "Ra"
  | "Ke";

export interface ChartHousePlacement {
  signNumber: number; // 1 = Aries .. 12 = Pisces
  signName: string;
  houseNumber?: number; // 1..12 relative to Lagna
  isLagna?: boolean;
  planets: Array<{
    key: PlanetKey;
    label: string;
    isRetrograde?: boolean;
    degree?: string;
  }>;
}

export interface KundaliChartData {
  id: "d1" | "d9" | "d10";
  title: string;
  subtitle: string;
  lagnaSignNumber: number; // 1..12
  placementsBySign: Record<number, ChartHousePlacement>;
  note?: string;
}

export interface PlanetaryPositionRow {
  key: PlanetKey;
  symbol: string;
  planet: string;
  sanskritName: string;
  zodiacSign: string;
  longitude: string;
  nakshatra: string;
  pada: number;
  house: number;
  status: string;
  statusTone: "positive" | "neutral" | "info";
}

export interface PanchangaItem {
  key: "vara" | "tithi" | "nakshatra" | "yoga" | "karana";
  label: string;
  sanskritTerm: string;
  value: string;
  summary: string;
  traditionalDetail: string;
  ruler?: string;
  endingTimeNote?: string;
}

export interface DashaPeriod {
  id: string;
  planet: string;
  sanskritPlanet: string;
  startDate: string;
  endDate: string;
  duration: string;
  isCurrent?: boolean;
  progressPercent?: number;
  subPeriods?: Array<{
    planet: string;
    startDate: string;
    endDate: string;
    isCurrent?: boolean;
  }>;
  themeNote: string;
}

export interface PersonalityCardItem {
  id: string;
  category: string;
  title: string;
  paragraphs: string[];
  basisTag: string;
}

export interface YogaDoshaItem {
  id: string;
  name: string;
  type: "Yoga" | "Dosha";
  status: string;
  statusTone: "positive" | "neutral" | "info";
  traditionalMeaning: string;
  applicableConditions: string;
  exceptions: string;
  sourceInfo: string;
}

export interface LifeInterpretationItem {
  id: string;
  area: string;
  title: string;
  overview: string;
  traditionalGuidance: string;
  engineSlotNote: string;
}

export interface BirthProfileMetric {
  id: "rashi" | "nakshatra" | "pada" | "lagna" | "rashiLord" | "mahadasha";
  label: string;
  value: string;
  subtitle: string;
}

export interface JanmaDetailRow {
  label: string;
  value: string;
  isUnavailable?: boolean;
  isDemoValue?: boolean;
}

export interface HoroscopeReportResponse {
  mode: "frontend-demo" | "live-engine";
  engineVersion: string;
  disclaimer: string;
  generatedAtIso: string;
  language: ReportLanguage;
  preferredChartStyle: ChartStyle;
  subject: BirthDetailsFormValues;
  keyProfile: BirthProfileMetric[];
  janmaVivaraalu: {
    leftColumn: JanmaDetailRow[];
    rightColumn: JanmaDetailRow[];
  };
  charts: {
    d1: KundaliChartData;
    d9: KundaliChartData;
    futureDivisionalCharts: Array<{ code: string; name: string; status: string }>;
  };
  planetaryPositions: PlanetaryPositionRow[];
  panchanga: PanchangaItem[];
  dasha: {
    birthBalance: string;
    currentMahadasha: string;
    currentAntardasha: string;
    periods: DashaPeriod[];
  };
  personality: PersonalityCardItem[];
  yogasAndDoshas: YogaDoshaItem[];
  lifeInterpretations: LifeInterpretationItem[];
  methodology: {
    ayanamsa: string;
    houseSystem: string;
    nodeType: string;
    limitations: string[];
  };
}
