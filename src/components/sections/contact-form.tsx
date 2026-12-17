"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonClasses } from "@/components/site/button";

type Status = "idle" | "sending" | "success" | "error";
type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

// Client tarafı format kontrolü — sunucudaki doğrulamayı (route.ts) tekrar
// eder; amaç kullanıcıya anında geri bildirim, sunucu son sözü söyler.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// v4: beyaz zemin + tek tip çizgi, 2px köşe; odakta Hızır yeşili halka.
const inputClasses =
  "w-full rounded-xs border border-rule bg-paper px-4 py-3 text-body text-ink transition-colors duration-150 placeholder:text-graphite focus-visible:border-hizir focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-hizir";

const inputErrorClasses = "border-danger";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function validate(payload: {
    name: string;
    email: string;
    message: string;
  }): FieldErrors {
    const errors: FieldErrors = {};
    if (!payload.name) errors.name = t("nameRequired");
    if (!payload.email) errors.email = t("emailRequired");
    else if (!EMAIL_PATTERN.test(payload.email))
      errors.email = t("emailInvalid");
    if (!payload.message) errors.message = t("messageRequired");
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      // Honeypot — insan kullanıcı bu alanı görmez ve doldurmaz.
      website: String(data.get("website") ?? "").trim(),
    };

    const errors = validate(payload);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setErrorMessage(t("requiredError"));
      // İlk hatalı alana odağı taşı (klavye/ekran okuyucu için kritik).
      const firstInvalid = (["name", "email", "message"] as FieldName[]).find(
        (f) => errors[f]
      );
      if (firstInvalid) form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setFieldErrors({});
    setStatus("sending");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("request-failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(t("error"));
    }
  }

  if (status === "success") {
    return (
      <div role="status">
        <p className="max-w-[48ch] text-lede text-ink">{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label={t("nameLabel")} htmlFor="name" error={fieldErrors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t("namePlaceholder")}
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={`${inputClasses}${fieldErrors.name ? ` ${inputErrorClasses}` : ""}`}
          />
        </Field>
        <Field label={t("emailLabel")} htmlFor="email" error={fieldErrors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={`${inputClasses}${fieldErrors.email ? ` ${inputErrorClasses}` : ""}`}
          />
        </Field>
      </div>

      <Field label={t("companyLabel")} htmlFor="company">
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder={t("companyPlaceholder")}
          className={inputClasses}
        />
      </Field>

      <Field label={t("messageLabel")} htmlFor="message" error={fieldErrors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder={t("messagePlaceholder")}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          className={`${inputClasses} resize-y${fieldErrors.message ? ` ${inputErrorClasses}` : ""}`}
        />
      </Field>

      {/* Honeypot: ekran dışında, odak zincirinde değil; botlar doldurur. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" && errorMessage ? (
        <p role="alert" aria-live="assertive" className="text-[15px] text-danger">
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 sm:items-start">
        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending" ? true : undefined}
          className={buttonClasses("primary", "w-full sm:w-auto")}
        >
          {status === "sending" ? t("sending") : t("submit")}
        </button>
        <p className="max-w-[60ch] text-sm text-graphite">
          {t.rich("privacyNotice", {
            link: (chunks) => (
              <Link href="/gizlilik" className="link">
                {chunks}
              </Link>
            ),
          })}
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[15px] font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
