"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { answerQuestion, botGreeting, botPrompts, type BotReply } from "@/lib/ghost-bot";
import { CONTACT_HREF } from "@/data/navigation";

type Message = {
  id: string;
  role: "bot" | "user";
  text: string;
  contact?: boolean;
};

const firstMessage: Message = { id: "pozdrav", role: "bot", text: botGreeting };

export function GhostBot({ headingId }: { headingId: string }) {
  const [messages, setMessages] = useState<Message[]>([firstMessage]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const count = useRef(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  function ask(raw: string) {
    const text = raw.trim();
    if (!text || thinking) return;

    count.current += 1;
    const userId = `ti-${count.current}`;
    setMessages((current) => [...current, { id: userId, role: "user", text }]);
    setDraft("");
    setThinking(true);

    const reply: BotReply = answerQuestion(text);
    const wait = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450;

    window.setTimeout(() => {
      count.current += 1;
      setMessages((current) => [
        ...current,
        { id: `bot-${count.current}`, role: "bot", text: reply.text, contact: reply.contact },
      ]);
      setThinking(false);
    }, wait);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <div className="relative grid items-stretch gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#070b16] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-16 size-72 rounded-full bg-[rgba(37,99,235,0.45)] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-0 size-64 rounded-full bg-[rgba(103,183,255,0.2)] blur-3xl" />

      <div className="relative flex flex-col">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#67b7ff]/30 bg-[#2563eb]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9fd0ff]">
          <span className="size-1.5 rounded-full bg-[#67b7ff]" />
          Online
        </p>
        <h2
          id={headingId}
          className="mt-4 text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Ghost Bot
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
          Pitaj direktno. Cene, rokovi, fajlovi i paketi, bez čekanja na mejl.
        </p>

        <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {botPrompts.map((prompt, index) => (
            <li key={prompt}>
              <button
                type="button"
                onClick={() => ask(prompt)}
                disabled={thinking}
                className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-left transition hover:border-[#67b7ff]/50 hover:bg-[#2563eb]/15 disabled:opacity-50"
              >
                <span className="font-heading text-sm font-black italic text-[#67b7ff]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold text-white">{prompt}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative flex h-[32rem] flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-black/50 sm:h-[36rem]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Image src="/brand/ghost-mark.png" alt="" width={36} height={36} className="size-9 object-contain mix-blend-screen" />
          <div className="min-w-0">
            <p className="font-heading text-base font-black italic uppercase tracking-tight text-white">Ghost Bot</p>
            <p className="truncate text-xs text-zinc-500">Odgovori sa sajta, ne izmišlja cene</p>
          </div>
        </div>

        <div ref={listRef} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {messages.map((message) =>
            message.role === "bot" ? (
              <div key={message.id} className="flex items-end gap-2">
                <Image src="/brand/ghost-mark.png" alt="" width={28} height={28} className="mb-1 size-7 shrink-0 object-contain mix-blend-screen" />
                <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3 text-sm leading-relaxed text-zinc-100">
                  <p className="break-words">{message.text}</p>
                  {message.contact ? (
                    <Link href={CONTACT_HREF} className="mt-2 inline-flex font-semibold text-white underline decoration-[#67b7ff] underline-offset-4">
                      Piši nam
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : (
              <div key={message.id} className="flex justify-end">
                <p className="max-w-[85%] break-words rounded-2xl rounded-br-md bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] px-4 py-3 text-sm leading-relaxed text-white">
                  {message.text}
                </p>
              </div>
            ),
          )}
          {thinking ? (
            <p className="pl-9 text-sm text-zinc-500" role="status">
              Ghost Bot piše...
            </p>
          ) : null}
        </div>

        <form onSubmit={onSubmit} className="border-t border-white/10 p-3">
          <label htmlFor={inputId} className="sr-only">
            Pitanje za Ghost Bot
          </label>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-2 py-1 focus-within:border-[#67b7ff]">
            <input
              id={inputId}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ukucaj pitanje..."
              maxLength={400}
              className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-zinc-500"
            />
            <button
              type="submit"
              disabled={thinking || draft.trim().length === 0}
              aria-label="Pošalji pitanje"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] text-white transition hover:brightness-110 disabled:opacity-40"
            >
              <ArrowUp className="size-5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
