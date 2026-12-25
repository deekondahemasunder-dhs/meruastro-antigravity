export type ReportLanguage = "en" | "te" | "hi";

export type ChartStyle = "south" | "north" | "east";

export type BirthTimeAccuracy = "exact" | "approximate" | "unknown";

export type GenderOption = "male" | "female" | "other" | "prefer_not_to_say" | "";

export type TimeFormat = "12h" | "24h";

export interface BirthplaceSuggestion {
  id: string;
  name: string;
  district: string;
  state: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  timezone: string;
  isDemo?: boolean;
}

export interface BirthDetailsFormValues {
  fullName: string;
  countryCode: string;
  countryName: string;
  birthplaceQuery: string;
  birthplace: BirthplaceSuggestion | null;
  birthDate: string; // DD/MM/YYYY
  timeFormat: TimeFormat;
  birthHour: string;
  birthMinute: string;
  birthPeriod: "AM" | "PM";
  birthTimeAccuracy: BirthTimeAccuracy;
  gender: GenderOption;
  reportLanguage: ReportLanguage;
  chartStyle: ChartStyle;
  // Optional contact details (never transmitted or stored remotely in prototype)
  email: string;
  dialCode: string;
  mobileNumber: string;
  // Future advanced calculation settings (prepared for FastAPI engine)
  ayanamsa: "lahiri" | "raman" | "kp";
  houseSystem: "whole_sign" | "equal" | "placidus";
  nodeType: "mean" | "true";
}

export interface CountryOption {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
}
