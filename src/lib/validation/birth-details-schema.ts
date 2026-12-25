import { z } from "zod";

const DATE_REGEX = /^(\d{2})\/(\d{2})\/(\d{4})$/;

export function isValidBirthDateString(value: string): boolean {
  const match = value.match(DATE_REGEX);
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return parsed <= today;
}

export const birthDetailsSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(100, "Name must be 100 characters or fewer."),
    countryCode: z.string().min(2, "Please select a country."),
    countryName: z.string().min(2, "Please select a country."),
    birthplaceQuery: z
      .string()
      .trim()
      .min(2, "Please select or enter your city or village of birth."),
    birthplace: z
      .object({
        id: z.string(),
        name: z.string(),
        district: z.string(),
        state: z.string(),
        country: z.string(),
        countryCode: z.string(),
        latitude: z.number(),
        longitude: z.number(),
        timezone: z.string(),
        isDemo: z.boolean().optional(),
      })
      .nullable(),
    birthDate: z
      .string()
      .trim()
      .regex(DATE_REGEX, "Use DD/MM/YYYY format (for example, 14/08/1995).")
      .refine((val) => isValidBirthDateString(val), {
        message: "Enter a valid past date between 1900 and today.",
      }),
    timeFormat: z.enum(["12h", "24h"]),
    birthHour: z.string().trim(),
    birthMinute: z.string().trim(),
    birthPeriod: z.enum(["AM", "PM"]),
    birthTimeAccuracy: z.enum(["exact", "approximate", "unknown"]),
    gender: z.enum(["male", "female", "other", "prefer_not_to_say", ""]),
    reportLanguage: z.enum(["en", "te", "hi"]),
    chartStyle: z.enum(["south", "north", "east"]),
    email: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        "Please enter a valid email address."
      ),
    dialCode: z.string(),
    mobileNumber: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || /^[0-9\s-]{6,15}$/.test(val),
        "Please enter a valid mobile number."
      ),
    ayanamsa: z.enum(["lahiri", "raman", "kp"]),
    houseSystem: z.enum(["whole_sign", "equal", "placidus"]),
    nodeType: z.enum(["mean", "true"]),
  })
  .superRefine((data, ctx) => {
    if (data.birthTimeAccuracy !== "unknown") {
      const hour = Number(data.birthHour);
      const minute = Number(data.birthMinute);

      if (data.birthHour === "" || Number.isNaN(hour)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["birthHour"],
          message: "Enter birth hour.",
        });
      } else if (data.timeFormat === "12h" && (hour < 1 || hour > 12)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["birthHour"],
          message: "Hour must be 1–12.",
        });
      } else if (data.timeFormat === "24h" && (hour < 0 || hour > 23)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["birthHour"],
          message: "Hour must be 0–23.",
        });
      }

      if (data.birthMinute === "" || Number.isNaN(minute)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["birthMinute"],
          message: "Enter minutes.",
        });
      } else if (minute < 0 || minute > 59) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["birthMinute"],
          message: "Minutes must be 0–59.",
        });
      }
    }
  });

export type ValidatedBirthDetails = z.infer<typeof birthDetailsSchema>;
