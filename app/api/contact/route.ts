import { contactErrors, contactForm, serviceLabel } from "@/data/contact";
import { EMAIL, STUDIO_NAME } from "@/lib/config";
import { buildContactMessage } from "@/lib/contact-message";
import {
  contactSchema,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact-schema";

/**
 * POST /api/contact — prima podatke iz kontakt forme.
 *
 * Email se šalje preko Resend-a (https://resend.com) ako su podešene env varijable:
 *   RESEND_API_KEY      – API ključ (obavezno za slanje emaila)
 *   CONTACT_TO_EMAIL    – gde stižu upiti (podrazumevano: EMAIL iz lib/config.ts)
 *   CONTACT_FROM_EMAIL  – pošiljalac sa verifikovanog domena
 *                         (podrazumevano: Resend test adresa onboarding@resend.dev)
 *
 * Ako ključ nije podešen ili slanje ne uspe, vraća se `delivery: "fallback"`,
 * a forma posetiocu nudi WhatsApp / mailto link sa popunjenom porukom.
 */

const MAX_BODY_BYTES = 10_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, errors: {}, message: contactErrors.invalid }, 413);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, errors: {}, message: contactErrors.invalid }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const errors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField | undefined;
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return json({ ok: false, errors }, 400);
  }

  const data = parsed.data;

  // Honeypot: bot je popunio skriveno polje. Odgovaramo kao da je sve u redu, ali ništa ne šaljemo.
  if (data.website) {
    return json({ ok: true, delivery: "email" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json({ ok: true, delivery: "fallback" });
  }

  const to = process.env.CONTACT_TO_EMAIL || EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || `${STUDIO_NAME} <onboarding@resend.dev>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `${contactForm.emailSubject}: ${serviceLabel(data.service)} (${data.name})`,
        text: buildContactMessage(data),
        // ako je posetilac ostavio email, "Odgovori" u inboxu ide direktno njemu
        ...(EMAIL_PATTERN.test(data.contact) ? { reply_to: data.contact } : {}),
      }),
    });

    if (!response.ok) {
      console.error("[contact] Resend je vratio grešku:", response.status, await response.text());
      return json({ ok: true, delivery: "fallback" });
    }
  } catch (error) {
    console.error("[contact] Slanje emaila nije uspelo:", error);
    return json({ ok: true, delivery: "fallback" });
  }

  return json({ ok: true, delivery: "email" });
}
