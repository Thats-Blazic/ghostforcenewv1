"use client";

import { m } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { question: string; answer: string };

/**
 * Animirani accordion. Otvoreno je jedno pitanje u isto vreme.
 * Odgovori ostaju u HTML-u i kada su zatvoreni (zbog pretraživača), ali su
 * tada `inert`, pa ih tastatura i čitači ekrana preskaču.
 */
export function Accordion({ items, defaultOpen = 0 }: { items: Item[]; defaultOpen?: number | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <ul className="flex max-w-3xl flex-col gap-2.5">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-pitanje-${index}`;
        const panelId = `${baseId}-odgovor-${index}`;
        const number = String(index + 1).padStart(2, "0");

        return (
          <li
            key={item.question}
            className={cn(
              "rounded-2xl border bg-[linear-gradient(100deg,rgba(37,99,235,0.16),rgba(7,11,22,0.2)_42%,#070b16_78%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors",
              open ? "border-[#60a5fa]/45" : "border-white/10 hover:border-[#60a5fa]/30",
            )}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left sm:px-5 sm:py-5"
              >
                <span className="w-8 shrink-0 font-heading text-sm font-black italic text-[#67b7ff]">{number}</span>
                <span className="flex-1 font-heading text-base font-bold text-white sm:text-lg">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full transition duration-300",
                    open ? "rotate-45 bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] text-white" : "bg-white/10 text-zinc-300",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <m.div
              id={panelId}
              inert={!open}
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="px-4 pb-5 text-[0.95rem] leading-7 text-zinc-300 sm:pb-6 sm:pl-[4.25rem] sm:pr-14 sm:text-base">
                {item.answer}
              </p>
            </m.div>
          </li>
        );
      })}
    </ul>
  );
}
