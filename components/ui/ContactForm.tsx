"use client";

import { CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { SiWhatsapp } from "react-icons/si";
import { contactForm, serviceOptions } from "@/data/contact";
import { mailtoLink, whatsappLink } from "@/lib/config";
import { buildContactMessage } from "@/lib/contact-message";
import type { ContactField, ContactResponse } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { Button, buttonClasses } from "./Button";

type Status = "idle" | "submitting" | "sent" | "fallback";
type FieldErrors = Partial<Record<ContactField, string>>;

const inputClasses =
  "w-full rounded-xl border border-ghost-line-strong bg-ghost-black/60 px-4 py-3 text-base text-white placeholder:text-zinc-500 transition focus:border-ghost-purple focus:outline-none focus:ring-2 focus:ring-ghost-purple/40 aria-invalid:border-rose-400";

/**
 * Kontakt forma bez naloga i baze.
 * 1. Šalje podatke na `/api/contact` (email preko Resend-a).
 * 2. Ako email nije podešen ili slanje ne uspe, nudi WhatsApp i mailto
 *    link sa već popunjenom porukom, tako da se upit nikada ne izgubi.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [fallback, setFallback] = useState<{ whatsapp: string; mailto: string } | null>(null);
  const { fields } = contactForm;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus("submitting");
    setErrors({});
    setFormError(null);

    const message = buildContactMessage({
      name: data.name ?? "",
      contact: data.contact ?? "",
      channel: data.channel,
      service: data.service ?? "",
      message: data.message ?? "",
    });
    const links = {
      whatsapp: whatsappLink(message),
      mailto: mailtoLink(contactForm.emailSubject, message),
    };

    let result: ContactResponse | null = null;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      result = (await response.json()) as ContactResponse;
    } catch {
      result = null;
    }

    if (result && !result.ok) {
      setErrors(result.errors);
      setFormError(result.message ?? contactForm.error);
      setStatus("idle");
      const firstInvalid = Object.keys(result.errors)[0];
      if (firstInvalid) form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (result?.ok && result.delivery === "email") {
      form.reset();
      setStatus("sent");
      return;
    }

    // Email nije podešen ili je slanje palo: otvori WhatsApp sa popunjenom porukom
    // i prikaži oba linka (za slučaj da je pregledač blokirao novi tab).
    setFallback(links);
    setStatus("fallback");
    if (result?.ok) window.open(links.whatsapp, "_blank", "noopener,noreferrer");
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <CircleCheck className="size-14 text-ghost-purple" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-bold">{contactForm.success.title}</h3>
        <p className="max-w-sm text-ghost-muted">{contactForm.success.text}</p>
        <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
          {contactForm.success.again}
        </Button>
      </div>
    );
  }

  return (
    <>
      {status === "fallback" && fallback ? (
        <div role="status" className="flex flex-col gap-4 py-6">
          <h3 className="font-heading text-2xl font-bold">{contactForm.fallback.title}</h3>
          <p className="text-ghost-muted">{contactForm.fallback.text}</p>
          <div className="flex flex-col gap-3">
            <a
              href={fallback.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary", "md", "w-full")}
            >
              <SiWhatsapp className="size-5" aria-hidden="true" />
              {contactForm.fallback.whatsapp}
            </a>
            <a href={fallback.mailto} className={buttonClasses("secondary", "md", "w-full")}>
              <Mail className="size-5" aria-hidden="true" />
              {contactForm.fallback.email}
            </a>
          </div>
          <Button variant="ghost" size="sm" className="self-start px-0" onClick={() => setStatus("idle")}>
            {contactForm.fallback.back}
          </Button>
        </div>
      ) : null}

      {/* Forma ostaje u DOM-u i dok je prikazan fallback, da se uneti tekst ne izgubi */}
      <form
        onSubmit={handleSubmit}
        className={cn("flex flex-col gap-4", status === "fallback" && "hidden")}
        aria-describedby={formError ? "kontakt-greska" : undefined}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label={fields.name.label} error={errors.name}>
            {(props) => (
              <input
                {...props}
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                placeholder={fields.name.placeholder}
                className={inputClasses}
              />
            )}
          </Field>
          <Field name="contact" label={fields.contact.label} error={errors.contact}>
            {(props) => (
              <input
                {...props}
                type="text"
                required
                minLength={3}
                maxLength={120}
                autoComplete="email"
                placeholder={fields.contact.placeholder}
                className={inputClasses}
              />
            )}
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            name="channel"
            label={fields.channel.label}
            hint={fields.channel.optional}
            error={errors.channel}
          >
            {(props) => (
              <input
                {...props}
                type="text"
                maxLength={200}
                autoComplete="url"
                inputMode="url"
                placeholder={fields.channel.placeholder}
                className={inputClasses}
              />
            )}
          </Field>
          <Field name="service" label={fields.service.label} error={errors.service}>
            {(props) => (
              <select {...props} required defaultValue="" className={cn(inputClasses, "h-[3.125rem]")}>
                <option value="" disabled>
                  {fields.service.placeholder}
                </option>
                {serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </div>

        <Field name="message" label={fields.message.label} error={errors.message}>
          {(props) => (
            <textarea
              {...props}
              required
              minLength={10}
              maxLength={2000}
              rows={5}
              placeholder={fields.message.placeholder}
              className={cn(inputClasses, "resize-y")}
            />
          )}
        </Field>

        {/* Honeypot protiv spama: ljudi ne vide ovo polje, botovi ga popune */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        {formError ? (
          <p id="kontakt-greska" role="alert" className="text-sm font-medium text-rose-300">
            {formError}
          </p>
        ) : null}

        <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full">
          {status === "submitting" ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              {contactForm.submitting}
            </>
          ) : (
            <>
              <Send className="size-5" aria-hidden="true" />
              {contactForm.submit}
            </>
          )}
        </Button>

        <p className="text-center text-xs text-ghost-muted">
          {contactForm.privacyNote}{" "}
          <Link href="/privatnost" className="underline underline-offset-2 transition hover:text-white">
            {contactForm.privacyLink}
          </Link>
          .
        </p>
      </form>
    </>
  );
}

type FieldControlProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

function Field({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: ContactField;
  label: string;
  hint?: string;
  error?: string;
  children: (props: FieldControlProps) => ReactNode;
}) {
  const id = `kontakt-${name}`;
  const errorId = `${id}-greska`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-zinc-200">
        {label}
        {hint ? <span className="text-xs font-normal text-ghost-muted">{hint}</span> : null}
      </label>
      {children({
        id,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="text-sm text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
