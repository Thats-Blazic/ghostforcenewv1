import { z } from "zod";
import { SERVICE_VALUES, contactErrors } from "@/data/contact";

/**
 * Validacija kontakt forme (koristi se na serveru, u `app/api/contact/route.ts`).
 * Polje `website` je honeypot: ljudi ga ne vide, a botovi ga popune.
 */
export const contactSchema = z.object({
  name: z
    .string({ error: contactErrors.name })
    .trim()
    .min(2, contactErrors.name)
    .max(80, contactErrors.name),
  contact: z
    .string({ error: contactErrors.contact })
    .trim()
    .min(3, contactErrors.contact)
    .max(120, contactErrors.contact),
  channel: z.string().trim().max(200, contactErrors.channel).optional().default(""),
  service: z.enum(SERVICE_VALUES, { error: contactErrors.service }),
  message: z
    .string({ error: contactErrors.messageShort })
    .trim()
    .min(10, contactErrors.messageShort)
    .max(2000, contactErrors.messageLong),
  website: z.string().optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField = "name" | "contact" | "channel" | "service" | "message";

export type ContactResponse =
  | { ok: true; delivery: "email" | "fallback" }
  | { ok: false; errors: Partial<Record<ContactField, string>>; message?: string };
