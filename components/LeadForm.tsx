"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { leadSchema, type FieldErrors, type LeadErrorCode } from "@/lib/validations/lead";

type Props = {
  locale: Locale;
  t: Dictionary;
};

function newIdempotencyKey() {
  return crypto.randomUUID();
}

export function LeadForm({ locale, t }: Props) {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [reference, setReference] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState(false);
  const [idempotencyKey] = useState(newIdempotencyKey);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const cityInputRef = useRef<HTMLInputElement>(null);
  const unitsInputRef = useRef<HTMLInputElement>(null);
  const rentInputRef = useRef<HTMLInputElement>(null);
  const baseId = useId();

  useEffect(() => {
    if (reference && successRef.current) successRef.current.focus();
  }, [reference]);

  useEffect(() => {
    function onPrefill(e: Event) {
      const detail = (
        e as CustomEvent<{ city?: string; units?: number; monthlyRent?: number }>
      ).detail;
      if (!detail) return;
      if (cityInputRef.current && typeof detail.city === "string") {
        cityInputRef.current.value = detail.city;
      }
      if (unitsInputRef.current && typeof detail.units === "number") {
        unitsInputRef.current.value = String(detail.units);
      }
      if (rentInputRef.current && typeof detail.monthlyRent === "number") {
        rentInputRef.current.value = String(detail.monthlyRent);
      }
    }
    window.addEventListener("huurbaken:prefill", onPrefill);
    return () => window.removeEventListener("huurbaken:prefill", onPrefill);
  }, []);

  function errMsg(field: keyof FieldErrors, code?: LeadErrorCode) {
    if (!code) return "";
    const map = t.form.errors[field as keyof typeof t.form.errors];
    if (map && typeof map === "object" && code in map) {
      return (map as Record<string, string>)[code] || t.form.errors.invalid;
    }
    return t.form.errors.invalid;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNetworkError(false);
    setErrors({});

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      postcode: String(fd.get("postcode") ?? ""),
      city: String(fd.get("city") ?? ""),
      units: String(fd.get("units") ?? ""),
      monthly_rent: String(fd.get("monthly_rent") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      locale,
      idempotency_key: idempotencyKey,
      honeypot: String(fd.get("company_website") ?? ""),
    };

    const clientParsed = leadSchema.safeParse(payload);
    if (!clientParsed.success) {
      const fe: FieldErrors = {};
      for (const issue of clientParsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fe[key as keyof FieldErrors]) {
          fe[key as keyof FieldErrors] = issue.message as LeadErrorCode;
        }
      }
      setErrors(fe);
      queueMicrotask(() => summaryRef.current?.focus());
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(clientParsed.data),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string;
        errors?: FieldErrors;
        error?: string;
      } | null;

      if (res.status === 413) {
        setErrors({ form: "invalid" });
        setNetworkError(true);
        return;
      }

      if (!res.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
          queueMicrotask(() => summaryRef.current?.focus());
        } else {
          setNetworkError(true);
          setErrors({ form: "invalid" });
        }
        return;
      }

      setReference(data.reference || "");
    } catch {
      setNetworkError(true);
      setErrors({ form: "invalid" });
    } finally {
      setPending(false);
    }
  }

  if (reference) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="animate-rise py-6 outline-none"
        role="status"
        aria-live="polite"
      >
        <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-tight text-ink">
          {t.sell.successTitle}
        </h2>
        <p className="mt-4 text-[15px] text-pewter">{t.sell.successBody}</p>
        <p className="mt-6 text-[14px] font-medium text-ink">
          {t.sell.referenceLabel}: <span className="font-mono text-teal">{reference}</span>
        </p>
      </div>
    );
  }

  const fieldClass =
    "mt-2 min-h-11 w-full rounded-[4px] border border-ink/12 bg-white px-3 py-3 text-[14px] text-ink outline-none transition-hb placeholder:text-[#8e8e8e] focus-visible:border-teal focus-visible:ring-2 focus-visible:ring-teal/35";
  const labelClass = "text-[13px] font-medium text-graphite";
  const errorKeys = Object.keys(errors).filter((k) => k !== "honeypot") as (keyof FieldErrors)[];

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5" noValidate>
      <div
        className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
        aria-hidden="true"
        inert
      >
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {errorKeys.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          className="rounded-[4px] border border-red-700/30 bg-red-50 px-4 py-3 text-[13px] text-red-800 outline-none"
        >
          <p className="font-medium">{networkError ? t.sell.networkError : t.sell.error}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorKeys.map((k) => (
              <li key={k}>{errMsg(k, errors[k])}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor={`${baseId}-name`}>
          {t.form.name} <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${baseId}-name`}
          name="name"
          required
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
          className={fieldClass}
          autoComplete="name"
        />
        {errors.name ? (
          <p id={`${baseId}-name-err`} className="mt-1 text-[12px] text-red-700">
            {errMsg("name", errors.name)}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${baseId}-email`}>
            {t.form.email} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            required
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
            className={fieldClass}
            autoComplete="email"
          />
          {errors.email ? (
            <p id={`${baseId}-email-err`} className="mt-1 text-[12px] text-red-700">
              {errMsg("email", errors.email)}
            </p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor={`${baseId}-phone`}>
            {t.form.phone} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            required
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${baseId}-phone-err` : undefined}
            className={fieldClass}
            autoComplete="tel"
            placeholder="+31 6 12345678"
          />
          {errors.phone ? (
            <p id={`${baseId}-phone-err`} className="mt-1 text-[12px] text-red-700">
              {errMsg("phone", errors.phone)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${baseId}-postcode`}>
            {t.form.postcode} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-postcode`}
            name="postcode"
            required
            aria-required="true"
            aria-invalid={!!errors.postcode}
            aria-describedby={errors.postcode ? `${baseId}-postcode-err` : undefined}
            className={fieldClass}
            autoComplete="postal-code"
            placeholder="1234 AB"
          />
          {errors.postcode ? (
            <p id={`${baseId}-postcode-err`} className="mt-1 text-[12px] text-red-700">
              {errMsg("postcode", errors.postcode)}
            </p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor={`${baseId}-city`}>
            {t.form.city} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={cityInputRef}
            id={`${baseId}-city`}
            name="city"
            required
            aria-required="true"
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? `${baseId}-city-err` : undefined}
            className={fieldClass}
            autoComplete="address-level2"
          />
          {errors.city ? (
            <p id={`${baseId}-city-err`} className="mt-1 text-[12px] text-red-700">
              {errMsg("city", errors.city)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${baseId}-units`}>
            {t.form.units} <span aria-hidden="true">*</span>
          </label>
          <input
            ref={unitsInputRef}
            id={`${baseId}-units`}
            name="units"
            type="number"
            min={1}
            max={500}
            required
            aria-required="true"
            aria-invalid={!!errors.units}
            aria-describedby={errors.units ? `${baseId}-units-err` : undefined}
            className={fieldClass}
            defaultValue={1}
          />
          {errors.units ? (
            <p id={`${baseId}-units-err`} className="mt-1 text-[12px] text-red-700">
              {errMsg("units", errors.units)}
            </p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor={`${baseId}-rent`}>
            {t.form.monthlyRent}
          </label>
          <input
            ref={rentInputRef}
            id={`${baseId}-rent`}
            name="monthly_rent"
            type="number"
            min={0}
            max={100000}
            aria-invalid={!!errors.monthly_rent}
            aria-describedby={errors.monthly_rent ? `${baseId}-rent-err` : undefined}
            className={fieldClass}
          />
          {errors.monthly_rent ? (
            <p id={`${baseId}-rent-err`} className="mt-1 text-[12px] text-red-700">
              {errMsg("monthly_rent", errors.monthly_rent)}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor={`${baseId}-message`}>
          {t.form.message}
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={4}
          maxLength={1000}
          aria-invalid={!!errors.message}
          className={fieldClass}
        />
      </div>

      <div className="flex items-start gap-1 text-[13px] leading-relaxed text-pewter">
        <label htmlFor={`${baseId}-consent`} className="-ml-3 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center">
          <input
            id={`${baseId}-consent`}
            type="checkbox"
            name="consent"
            required
            aria-required="true"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${baseId}-consent-err` : undefined}
            className="h-5 w-5 cursor-pointer accent-teal"
          />
        </label>
        <label htmlFor={`${baseId}-consent`} className="min-h-11 pt-3">
          {t.form.consentBefore}{" "}
          <Link href={localizedPath(locale, "privacy")} className="underline underline-offset-2 hover:text-ink">
            {t.form.privacyLink}
          </Link>
          {t.form.consentAfter} <span aria-hidden="true">*</span>
        </label>
      </div>
      {errors.consent ? (
        <p id={`${baseId}-consent-err`} className="text-[12px] text-red-700">
          {errMsg("consent", errors.consent)}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="btn-primary min-h-11 transition-hb disabled:opacity-60">
        {pending ? t.form.submitting : t.form.submit}
      </button>
    </form>
  );
}
