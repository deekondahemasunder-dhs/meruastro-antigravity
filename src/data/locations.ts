import type { BirthplaceSuggestion, CountryOption } from "@/types/birth-details";

export const COUNTRIES: CountryOption[] = [
  { code: "IN", name: "India", flag: "🇮🇳", dialCode: "+91" },
  { code: "US", name: "United States", flag: "🇺🇸", dialCode: "+1" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", dialCode: "+44" },
  { code: "CA", name: "Canada", flag: "🇨🇦", dialCode: "+1" },
  { code: "AU", name: "Australia", flag: "🇦🇺", dialCode: "+61" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", dialCode: "+65" },
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", dialCode: "+971" },
  { code: "DE", name: "Germany", flag: "🇩🇪", dialCode: "+49" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", dialCode: "+64" },
  { code: "MY", name: "Malaysia", flag: "🇲🇾", dialCode: "+60" },
  { code: "NP", name: "Nepal", flag: "🇳🇵", dialCode: "+977" },
  { code: "LK", name: "Sri Lanka", flag: "🇱🇰", dialCode: "+94" },
];

/**
 * Curated frontend demonstration dataset ONLY.
 * Clearly NOT a complete global gazetteer.
 * Prepared for replacement by a geocoding + historical timezone API in Python FastAPI.
 */
export const DEMO_BIRTHPLACES: BirthplaceSuggestion[] = [
  {
    id: "in-hyd",
    name: "Hyderabad",
    district: "Hyderabad",
    state: "Telangana",
    country: "India",
    countryCode: "IN",
    latitude: 17.385,
    longitude: 78.4867,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-vja",
    name: "Vijayawada",
    district: "NTR",
    state: "Andhra Pradesh",
    country: "India",
    countryCode: "IN",
    latitude: 16.5062,
    longitude: 80.648,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-tpt",
    name: "Tirupati",
    district: "Tirupati",
    state: "Andhra Pradesh",
    country: "India",
    countryCode: "IN",
    latitude: 13.6288,
    longitude: 79.4192,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-vsk",
    name: "Visakhapatnam",
    district: "Visakhapatnam",
    state: "Andhra Pradesh",
    country: "India",
    countryCode: "IN",
    latitude: 17.6868,
    longitude: 83.2185,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-blr",
    name: "Bengaluru",
    district: "Bengaluru Urban",
    state: "Karnataka",
    country: "India",
    countryCode: "IN",
    latitude: 12.9716,
    longitude: 77.5946,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-chn",
    name: "Chennai",
    district: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    countryCode: "IN",
    latitude: 13.0827,
    longitude: 80.2707,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-mum",
    name: "Mumbai",
    district: "Mumbai Suburban",
    state: "Maharashtra",
    country: "India",
    countryCode: "IN",
    latitude: 19.076,
    longitude: 72.8777,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-pun",
    name: "Pune",
    district: "Pune",
    state: "Maharashtra",
    country: "India",
    countryCode: "IN",
    latitude: 18.5204,
    longitude: 73.8567,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-del",
    name: "New Delhi",
    district: "New Delhi",
    state: "Delhi",
    country: "India",
    countryCode: "IN",
    latitude: 28.6139,
    longitude: 77.209,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-jai",
    name: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
    country: "India",
    countryCode: "IN",
    latitude: 26.9124,
    longitude: 75.7873,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-var",
    name: "Varanasi",
    district: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    countryCode: "IN",
    latitude: 25.3176,
    longitude: 82.9739,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-kol",
    name: "Kolkata",
    district: "Kolkata",
    state: "West Bengal",
    country: "India",
    countryCode: "IN",
    latitude: 22.5726,
    longitude: 88.3639,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-ahm",
    name: "Ahmedabad",
    district: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    countryCode: "IN",
    latitude: 23.0225,
    longitude: 72.5714,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-koc",
    name: "Kochi",
    district: "Ernakulam",
    state: "Kerala",
    country: "India",
    countryCode: "IN",
    latitude: 9.9312,
    longitude: 76.2673,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "in-wgl",
    name: "Warangal",
    district: "Hanamkonda",
    state: "Telangana",
    country: "India",
    countryCode: "IN",
    latitude: 17.9689,
    longitude: 79.5941,
    timezone: "Asia/Kolkata",
    isDemo: true,
  },
  {
    id: "us-nyc",
    name: "New York",
    district: "New York County",
    state: "New York",
    country: "United States",
    countryCode: "US",
    latitude: 40.7128,
    longitude: -74.006,
    timezone: "America/New_York",
    isDemo: true,
  },
  {
    id: "us-sfo",
    name: "San Francisco",
    district: "San Francisco County",
    state: "California",
    country: "United States",
    countryCode: "US",
    latitude: 37.7749,
    longitude: -122.4194,
    timezone: "America/Los_Angeles",
    isDemo: true,
  },
  {
    id: "us-dal",
    name: "Dallas",
    district: "Dallas County",
    state: "Texas",
    country: "United States",
    countryCode: "US",
    latitude: 32.7767,
    longitude: -96.797,
    timezone: "America/Chicago",
    isDemo: true,
  },
  {
    id: "gb-lon",
    name: "London",
    district: "Greater London",
    state: "England",
    country: "United Kingdom",
    countryCode: "GB",
    latitude: 51.5072,
    longitude: -0.1276,
    timezone: "Europe/London",
    isDemo: true,
  },
  {
    id: "ca-tor",
    name: "Toronto",
    district: "Greater Toronto Area",
    state: "Ontario",
    country: "Canada",
    countryCode: "CA",
    latitude: 43.6532,
    longitude: -79.3832,
    timezone: "America/Toronto",
    isDemo: true,
  },
  {
    id: "au-syd",
    name: "Sydney",
    district: "Greater Sydney",
    state: "New South Wales",
    country: "Australia",
    countryCode: "AU",
    latitude: -33.8688,
    longitude: 151.2093,
    timezone: "Australia/Sydney",
    isDemo: true,
  },
  {
    id: "sg-sg",
    name: "Singapore",
    district: "Central Region",
    state: "Singapore",
    country: "Singapore",
    countryCode: "SG",
    latitude: 1.3521,
    longitude: 103.8198,
    timezone: "Asia/Singapore",
    isDemo: true,
  },
  {
    id: "ae-dxb",
    name: "Dubai",
    district: "Dubai",
    state: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
    latitude: 25.2048,
    longitude: 55.2708,
    timezone: "Asia/Dubai",
    isDemo: true,
  },
  {
    id: "np-ktm",
    name: "Kathmandu",
    district: "Kathmandu",
    state: "Bagmati",
    country: "Nepal",
    countryCode: "NP",
    latitude: 27.7172,
    longitude: 85.324,
    timezone: "Asia/Kathmandu",
    isDemo: true,
  },
];

export async function searchDemoBirthplaces(
  query: string,
  countryCode: string
): Promise<BirthplaceSuggestion[]> {
  // Subtle latency to demonstrate loading state gracefully
  await new Promise((resolve) => setTimeout(resolve, 180));

  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return DEMO_BIRTHPLACES.filter((p) => p.countryCode === countryCode).slice(0, 6);
  }

  // Trigger simulated error state if user types "__error" (useful for testing)
  if (trimmed === "__error") {
    throw new Error("Unable to reach sample location directory.");
  }

  const sameCountry = DEMO_BIRTHPLACES.filter(
    (p) =>
      p.countryCode === countryCode &&
      (p.name.toLowerCase().includes(trimmed) ||
        p.district.toLowerCase().includes(trimmed) ||
        p.state.toLowerCase().includes(trimmed))
  );

  if (sameCountry.length > 0) return sameCountry.slice(0, 6);

  return DEMO_BIRTHPLACES.filter(
    (p) =>
      p.name.toLowerCase().includes(trimmed) ||
      p.district.toLowerCase().includes(trimmed) ||
      p.state.toLowerCase().includes(trimmed) ||
      p.country.toLowerCase().includes(trimmed)
  ).slice(0, 6);
}
