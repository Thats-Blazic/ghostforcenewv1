import { serviceLabel } from "@/data/contact";
import { STUDIO_NAME } from "@/lib/config";

export type ContactMessageData = {
  name: string;
  contact: string;
  channel?: string;
  service: string;
  message: string;
};

/**
 * Tekst poruke koji se šalje emailom (Resend) ili se unapred popuni
 * u WhatsApp / mailto linku kada email slanje nije podešeno.
 */
export function buildContactMessage(data: ContactMessageData): string {
  const lines = [
    `Zdravo! Javljam se preko sajta ${STUDIO_NAME}.`,
    "",
    `Ime: ${data.name.trim()}`,
    `Kontakt: ${data.contact.trim()}`,
  ];

  if (data.channel?.trim()) lines.push(`Kanal / link: ${data.channel.trim()}`);

  lines.push(`Usluga: ${serviceLabel(data.service)}`, "", "Poruka:", data.message.trim());

  return lines.join("\n");
}
