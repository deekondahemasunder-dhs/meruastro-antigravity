"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Sun,
  User,
  Globe,
  Calendar,
  Clock,
  Languages,
  LayoutGrid,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  SlidersHorizontal,
  Mail,
} from "lucide-react";
import {
  birthDetailsSchema,
  type ValidatedBirthDetails,
} from "@/lib/validation/birth-details-schema";
import { useHoroscope } from "@/lib/context/horoscope-context";
import {
  getMessages,
  LANGUAGE_OPTIONS,
  FUTURE_LANGUAGE_OPTIONS,
} from "@/lib/i18n";
import { generateHoroscopePreview } from "@/lib/api/horoscope-client";
import type { BirthDetailsFormValues } from "@/types/birth-details";
import { CountrySelector } from "./CountrySelector";
import { BirthplaceAutocomplete } from "./BirthplaceAutocomplete";
import { BirthDateInput } from "./BirthDateInput";
import { BirthTimeInput } from "./BirthTimeInput";
import { GenderSelector } from "./GenderSelector";
import { ChartStyleSelector } from "@/components/kundali-charts/ChartStyleSelector";
import { SelectionTile } from "@/components/ui/SelectionTile";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { LoadingState } from "@/components/ui/LoadingState";

export function HoroscopeBirthForm() {
  const router = useRouter();
  const {
    uiLanguage,
    setUiLanguage,
    birthDetails,
    setBirthDetails,
    setReport,
  } = useHoroscope();
  const t = getMessages(uiLanguage);
  const isTelugu = uiLanguage === "te";

  const [contactOpen, setContactOpen] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ValidatedBirthDetails>({
    resolver: zodResolver(birthDetailsSchema),
    defaultValues: {
      ...birthDetails,
      reportLanguage: birthDetails.reportLanguage || uiLanguage,
    },
    mode: "onBlur",
  });

  const countryCode = watch("countryCode");
  const birthTimeAccuracy = watch("birthTimeAccuracy");
  const timeFormat = watch("timeFormat");
  const selectedPlace = watch("birthplace");
  const isTimeUnknown = birthTimeAccuracy === "unknown";

  const onSubmit = async (data: ValidatedBirthDetails) => {
    setSubmitError(null);
    setIsGenerating(true);
    try {
      const values = data as BirthDetailsFormValues;
      setBirthDetails(values);
      setUiLanguage(values.reportLanguage);
      const previewReport = await generateHoroscopePreview(values);
      setReport(previewReport);
      router.push("/horoscope/result");
    } catch (err) {
      setIsGenerating(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : isTelugu
            ? "నివేదిక సిద్ధం చేసే సమయంలో సమస్య ఎదురైంది. దయచేసి మీ వివరాలను మళ్లీ తనిఖీ చేయండి."
            : "Unable to calculate horoscope from the backend engine. Please ensure the FastAPI server is running and try again."
      );
    }
  };

  return (
    <>
      {isGenerating && (
        <LoadingState
          title={t.loading.title}
          subtitle={t.loading.subtitle}
          badge={t.loading.badge}
        />
      )}

      <div
        id="horoscope-form"
        className="card-luxury w-full overflow-hidden scroll-mt-20"
      >
        {/* Card Header */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-border/80 bg-[#FFFDFB]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne-soft bg-peach-soft/70 text-primary">
              <Sun className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                className={`font-editorial text-foreground leading-tight truncate ${
                  isTelugu
                    ? "text-[19px] sm:text-[21px] font-semibold"
                    : "text-[20px] sm:text-[22px] font-medium"
                }`}
              >
                {t.form.headerTitle}
              </h2>
              <p className="text-[12.5px] text-muted truncate mt-0.5">
                {t.form.headerSubtitle}
              </p>
            </div>
          </div>
          <span className="shrink-0 inline-flex items-center rounded-full bg-peach-soft border border-champagne-soft px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] text-primary-deep">
            {t.form.freeBadge}
          </span>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="px-5 sm:px-6 py-4 sm:py-5 space-y-5"
        >
          {/* Birth Details */}
          <fieldset className="space-y-3.5">
            <legend className="sr-only">{t.form.section1Heading}</legend>
            <div className="flex items-center gap-2.5">
              <span className="text-[12.5px] font-semibold text-foreground tracking-[0.01em]">
                {t.form.section1Heading}
              </span>
              <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
            </div>

            {/* Full Name */}
            <div>
              <label
                htmlFor="full-name-input"
                className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-1.5"
              >
                <User className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
                <span>
                  {t.form.fullNameLabel} <span className="text-primary">*</span>
                </span>
              </label>
              <input
                id="full-name-input"
                type="text"
                autoComplete="name"
                placeholder={t.form.fullNamePlaceholder}
                aria-invalid={Boolean(errors.fullName)}
                {...register("fullName")}
                className={`w-full h-[48px] rounded-[10px] border bg-input-bg px-3.5 text-[15.5px] text-foreground placeholder:text-muted-light transition-colors focus:outline-none focus:bg-white ${
                  errors.fullName
                    ? "border-[#C73519]"
                    : "border-border hover:border-champagne focus:border-primary"
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-[12px] text-primary-deep">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Combined Country & Birthplace row */}
            <div className="grid grid-cols-1 sm:grid-cols-[164px_1fr] gap-3.5">
              <div>
                <label className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-1.5">
                  <Globe className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
                  <span>{t.form.countryLabel}</span>
                </label>
                <Controller
                  control={control}
                  name="countryCode"
                  render={({ field }) => (
                    <CountrySelector
                      value={field.value}
                      onChange={(country) => {
                        field.onChange(country.code);
                        setValue("countryName", country.name);
                        setValue("dialCode", country.dialCode);
                        setValue("birthplace", null);
                      }}
                      error={errors.countryCode?.message}
                    />
                  )}
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-1.5">
                  <span>
                    {t.form.birthplaceLabel} <span className="text-primary">*</span>
                  </span>
                </label>
                <Controller
                  control={control}
                  name="birthplaceQuery"
                  render={({ field }) => (
                    <BirthplaceAutocomplete
                      query={field.value}
                      countryCode={countryCode}
                      selectedPlace={selectedPlace}
                      placeholder={t.form.birthplacePlaceholder}
                      helperText={t.form.birthplaceHelper}
                      error={errors.birthplaceQuery?.message}
                      onQueryChange={(val) => {
                        field.onChange(val);
                        if (
                          selectedPlace &&
                          val !== `${selectedPlace.name}, ${selectedPlace.state}`
                        ) {
                          setValue("birthplace", null);
                        }
                      }}
                      onSelectPlace={(place) => {
                        setValue("birthplace", place, { shouldValidate: true });
                        field.onChange(`${place.name}, ${place.state}`);
                      }}
                    />
                  )}
                />
                {errors.birthplaceQuery && (
                  <p className="mt-1 text-[12px] text-primary-deep">
                    {errors.birthplaceQuery.message}
                  </p>
                )}
              </div>
            </div>

            {/* Birth Date & Time two-column row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="birth-date-input"
                  className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-1.5"
                >
                  <Calendar className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    {t.form.birthDateLabel} <span className="text-primary">*</span>
                  </span>
                </label>
                <Controller
                  control={control}
                  name="birthDate"
                  render={({ field }) => (
                    <BirthDateInput
                      id="birth-date-input"
                      value={field.value}
                      onChange={field.onChange}
                      placeholder={t.form.birthDatePlaceholder}
                      error={errors.birthDate?.message}
                    />
                  )}
                />
                {errors.birthDate && (
                  <p className="mt-1 text-[12px] text-primary-deep">
                    {errors.birthDate.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-1.5">
                  <Clock className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    {t.form.birthTimeLabel}{" "}
                    {!isTimeUnknown && <span className="text-primary">*</span>}
                  </span>
                </label>
                <Controller
                  control={control}
                  name="birthHour"
                  render={({ field: hourField }) => (
                    <Controller
                      control={control}
                      name="birthMinute"
                      render={({ field: minField }) => (
                        <Controller
                          control={control}
                          name="birthPeriod"
                          render={({ field: periodField }) => (
                            <BirthTimeInput
                              hour={hourField.value}
                              minute={minField.value}
                              period={periodField.value}
                              timeFormat={timeFormat}
                              disabled={isTimeUnknown}
                              error={
                                errors.birthHour?.message ||
                                errors.birthMinute?.message
                              }
                              onHourChange={hourField.onChange}
                              onMinuteChange={minField.onChange}
                              onPeriodChange={periodField.onChange}
                              onTimeFormatChange={(fmt) =>
                                setValue("timeFormat", fmt)
                              }
                            />
                          )}
                        />
                      )}
                    />
                  )}
                />
                {(errors.birthHour || errors.birthMinute) && !isTimeUnknown && (
                  <p className="mt-1 text-[12px] text-primary-deep">
                    {errors.birthHour?.message || errors.birthMinute?.message}
                  </p>
                )}
              </div>
            </div>

            {/* Birth-time accuracy + Unknown toggle */}
            <div className="rounded-[12px] border border-border/80 bg-[#FCF9F5] p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-foreground">
                  {t.form.birthTimeAccuracyLabel}
                </span>
                <label className="inline-flex items-center gap-2 text-[12.5px] text-primary-deep font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isTimeUnknown}
                    onChange={(e) =>
                      setValue(
                        "birthTimeAccuracy",
                        e.target.checked ? "unknown" : "exact",
                        { shouldValidate: true }
                      )
                    }
                    className="h-4 w-4 rounded border-border accent-[#E94B29] cursor-pointer"
                  />
                  {t.form.unknownTimeCheckbox}
                </label>
              </div>
              <div
                className="grid grid-cols-3 gap-2"
                role="radiogroup"
                aria-label="Birth time accuracy"
              >
                {(
                  [
                    { id: "exact", label: isTelugu ? "ఖచ్చితమైనది" : "Exact" },
                    { id: "approximate", label: isTelugu ? "సుమారుగా" : "Approximate" },
                    { id: "unknown", label: isTelugu ? "తెలియదు" : "Unknown" },
                  ] as const
                ).map((opt) => {
                  const active = birthTimeAccuracy === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        setValue("birthTimeAccuracy", opt.id, {
                          shouldValidate: true,
                        })
                      }
                      className={`h-[36px] rounded-[8px] border text-[12.5px] font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-selected border-primary text-primary-deep font-semibold"
                          : "bg-white border-border text-muted hover:text-foreground hover:border-champagne"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {isTimeUnknown && (
                <p className="text-[11.5px] text-muted leading-snug">
                  {isTelugu
                    ? "నకిలీ సమయాన్ని ఉపయోగించము. పుట్టిన సమయం అవసరమైన లగ్నం వంటి అంశాలు అందుబాటులో ఉండవని చూపుతాము."
                    : "No fake birth time will be substituted. Time-dependent factors such as Lagna and house cusps will be marked unavailable."}
                </p>
              )}
            </div>

            {/* Gender */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[13px] font-medium text-foreground">
                  {t.form.genderLabel}
                </label>
                <span className="text-[11.5px] text-muted">
                  {t.form.optionalTag}
                </span>
              </div>
              <Controller
                control={control}
                name="gender"
                render={({ field }) => (
                  <GenderSelector value={field.value} onChange={field.onChange} />
                )}
              />
            </div>
          </fieldset>

          {/* Personalize Your Report */}
          <fieldset className="space-y-3.5 pt-3 border-t border-border/70">
            <legend className="sr-only">{t.form.section2Heading}</legend>
            <div className="flex items-center gap-2.5">
              <span className="text-[12.5px] font-semibold text-foreground tracking-[0.01em]">
                {t.form.section2Heading}
              </span>
              <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
            </div>

            {/* Report Language Tiles */}
            <div>
              <label className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-2">
                <Languages className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
                <span>{t.form.reportLanguageLabel}</span>
              </label>
              <Controller
                control={control}
                name="reportLanguage"
                render={({ field }) => (
                  <div className="grid grid-cols-3 gap-2">
                    {LANGUAGE_OPTIONS.map((lang) => (
                      <SelectionTile
                        key={lang.code}
                        selected={field.value === lang.code}
                        onClick={() => {
                          field.onChange(lang.code);
                          setUiLanguage(lang.code);
                        }}
                        title={lang.nativeLabel}
                        subtitle={lang.englishLabel}
                      />
                    ))}
                  </div>
                )}
              />
              <p className="mt-1.5 text-[11px] text-muted">
                {isTelugu ? "త్వరలో: " : "Coming soon: "}
                {FUTURE_LANGUAGE_OPTIONS.map((l) => l.nativeLabel).join(" · ")}
              </p>
            </div>

            {/* Kundali Chart Style Cards */}
            <div>
              <label className="flex items-center gap-1.5 text-[13px] font-medium text-foreground mb-2">
                <LayoutGrid className="h-3.5 w-3.5 text-champagne" strokeWidth={1.8} aria-hidden="true" />
                <span>{t.form.chartStyleLabel}</span>
              </label>
              <Controller
                control={control}
                name="chartStyle"
                render={({ field }) => (
                  <ChartStyleSelector
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            {/* Compact side-by-side accordions on desktop */}
            <div className="grid grid-cols-1 gap-2.5">
              {/* Optional Contact Details */}
              <div className="rounded-[12px] border border-border bg-input-bg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setContactOpen((v) => !v)}
                  aria-expanded={contactOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left min-h-[44px] hover:bg-peach-soft/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Mail className="h-3.5 w-3.5 text-muted shrink-0" aria-hidden="true" />
                    <span className="text-[13px] font-medium text-foreground truncate">
                      {t.form.contactAccordionTitle}
                    </span>
                    <span className="text-[10.5px] text-muted hidden sm:inline">
                      · {t.form.optionalTag}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted shrink-0 transition-transform duration-150 ${
                      contactOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {contactOpen && (
                  <div className="px-4 pb-3.5 pt-2 border-t border-border/70 bg-white space-y-2.5">
                    <p className="text-[11.5px] text-muted">
                      {t.form.contactAccordionHint}
                    </p>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-medium text-foreground mb-1"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="name@example.com"
                        {...register("email")}
                        className="w-full h-[46px] rounded-[10px] border border-border bg-input-bg px-3.5 text-[14.5px] text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary focus:bg-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-primary-deep">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-[88px_1fr] gap-2.5">
                      <div>
                        <label
                          htmlFor="contact-dial"
                          className="block text-[12px] font-medium text-foreground mb-1"
                        >
                          Code
                        </label>
                        <input
                          id="contact-dial"
                          type="text"
                          {...register("dialCode")}
                          className="w-full h-[46px] rounded-[10px] border border-border bg-input-bg px-3 text-[14.5px] text-foreground focus:outline-none focus:border-primary focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-mobile"
                          className="block text-[12px] font-medium text-foreground mb-1"
                        >
                          Mobile number
                        </label>
                        <input
                          id="contact-mobile"
                          type="tel"
                          placeholder="98765 43210"
                          {...register("mobileNumber")}
                          className="w-full h-[46px] rounded-[10px] border border-border bg-input-bg px-3.5 text-[14.5px] text-foreground placeholder:text-muted-light focus:outline-none focus:border-primary focus:bg-white"
                        />
                        {errors.mobileNumber && (
                          <p className="mt-1 text-[12px] text-primary-deep">
                            {errors.mobileNumber.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Advanced Calculation Settings */}
              <div className="rounded-[12px] border border-border bg-input-bg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setAdvancedOpen((v) => !v)}
                  aria-expanded={advancedOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left min-h-[44px] hover:bg-peach-soft/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <SlidersHorizontal
                      className="h-3.5 w-3.5 text-muted shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-medium text-foreground truncate">
                      {t.form.advancedAccordionTitle}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted shrink-0 transition-transform duration-150 ${
                      advancedOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {advancedOpen && (
                  <div className="px-4 pb-3.5 pt-2 border-t border-border/70 bg-white space-y-2.5">
                    <p className="text-[11.5px] text-muted">
                      {t.form.advancedAccordionHint}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label
                          htmlFor="ayanamsa-select"
                          className="block text-[12px] font-medium text-foreground mb-1"
                        >
                          Ayanamsa
                        </label>
                        <select
                          id="ayanamsa-select"
                          {...register("ayanamsa")}
                          className="w-full h-[44px] rounded-[10px] border border-border bg-input-bg px-2.5 text-[13.5px] text-foreground focus:outline-none focus:border-primary"
                        >
                          <option value="lahiri">Lahiri (Default)</option>
                          <option value="raman" disabled>B. V. Raman (Coming soon)</option>
                          <option value="kp" disabled>KP (Coming soon)</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="house-system-select"
                          className="block text-[12px] font-medium text-foreground mb-1"
                        >
                          House System
                        </label>
                        <select
                          id="house-system-select"
                          {...register("houseSystem")}
                          className="w-full h-[44px] rounded-[10px] border border-border bg-input-bg px-2.5 text-[13.5px] text-foreground focus:outline-none focus:border-primary"
                        >
                          <option value="whole_sign">Whole Sign (Default)</option>
                          <option value="equal" disabled>Equal House (Coming soon)</option>
                          <option value="placidus" disabled>Placidus (Coming soon)</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="node-type-select"
                          className="block text-[12px] font-medium text-foreground mb-1"
                        >
                          Lunar Nodes
                        </label>
                        <select
                          id="node-type-select"
                          {...register("nodeType")}
                          className="w-full h-[44px] rounded-[10px] border border-border bg-input-bg px-2.5 text-[13.5px] text-foreground focus:outline-none focus:border-primary"
                        >
                          <option value="mean">Mean Node</option>
                          <option value="true">True Node</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </fieldset>

          {submitError && (
            <div
              role="alert"
              className="rounded-[10px] border border-[#E8C8BD] bg-[#FFF6F3] px-3.5 py-2.5 text-[13px] text-primary-deep"
            >
              {submitError}
            </div>
          )}

          {/* Primary CTA */}
          <div className="pt-0.5 space-y-2">
            <PrimaryButton
              type="submit"
              fullWidth
              isLoading={isGenerating}
              loadingText={t.form.submittingCta}
              className="h-[52px]"
            >
              <span>{t.form.submitCta}</span>
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </PrimaryButton>
            <p className="flex items-center justify-center gap-1.5 text-[12px] text-muted text-center">
              <ShieldCheck
                className="h-3.5 w-3.5 text-champagne shrink-0"
                aria-hidden="true"
              />
              <span>{t.form.submitFootnote}</span>
            </p>
          </div>
        </form>
      </div>
    </>
  );
}
