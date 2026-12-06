import { Mail } from "lucide-react";
import { SiDiscord, SiInstagram, SiWhatsapp } from "react-icons/si";
import type { IconComponent } from "@/data/types";
import { DISCORD_URL, EMAIL, INSTAGRAM_URL, WHATSAPP_URL, mailtoLink } from "@/lib/config";
import { cn } from "@/lib/utils";

/** Kontakt kanali — linkovi dolaze iz `lib/config.ts`. */
export const contactChannels: {
  id: "whatsapp" | "discord" | "instagram" | "email";
  label: string;
  href: string;
  icon: IconComponent;
}[] = [
  { id: "whatsapp", label: "WhatsApp", href: WHATSAPP_URL, icon: SiWhatsapp },
  { id: "discord", label: "Discord", href: DISCORD_URL, icon: SiDiscord },
  { id: "instagram", label: "Instagram", href: INSTAGRAM_URL, icon: SiInstagram },
  { id: "email", label: EMAIL, href: mailtoLink(), icon: Mail },
];

const channelTone: Record<(typeof contactChannels)[number]["id"], string> = {
  whatsapp: "bg-[linear-gradient(145deg,#4ade80,#16a34a)]",
  discord: "bg-[linear-gradient(145deg,#818cf8,#5865F2)]",
  instagram: "bg-[linear-gradient(145deg,#fb7185,#a855f7)]",
  email: "bg-[linear-gradient(145deg,#67b7ff,#2563eb)]",
};

/** Obojene ikonice društvenih mreža, u istom stilu kao kontakt sekcija. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {contactChannels.map((channel) => {
        const Icon = channel.icon;
        const external = channel.id !== "email";
        return (
          <li key={channel.id}>
            <a
              href={channel.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={channel.id === "email" ? `Email: ${EMAIL}` : channel.label}
              className={`grid size-11 place-items-center rounded-2xl text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.8)] transition hover:-translate-y-0.5 hover:brightness-110 ${channelTone[channel.id]}`}
            >
              <Icon className="size-5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
