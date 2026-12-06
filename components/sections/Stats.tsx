import { CountUp } from "@/components/ui/CountUp";
import { Container } from "@/components/ui/Section";
import { stats } from "@/data/stats";

/** Dve velike kartice + dva manja broja, u ritmu studijskog sajta. */
export function Stats() {
  const [first, second, third, fourth] = stats;

  return (
    <section aria-label="Ghost Force Studio u brojkama" className="relative py-8 sm:py-14">
      <Container>
        <h2 className="mb-8 text-center font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
          Studio u <span className="text-gradient">brojkama</span>
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {first ? <BigStat stat={first} tone="warm" /> : null}
          {second ? <BigStat stat={second} tone="violet" /> : null}
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {[third, fourth].filter(Boolean).map((stat) => (
            <li key={stat!.label} className="rounded-3xl border border-white/8 bg-white/[0.03] px-6 py-5">
              <p className="font-heading text-4xl font-extrabold tracking-tight">
                <span className="text-gradient">
                  <CountUp value={stat!.value} suffix={stat!.suffix} />
                </span>
              </p>
              <p className="mt-1 text-sm text-zinc-300">{stat!.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function BigStat({
  stat,
  tone,
}: {
  stat: (typeof stats)[number];
  tone: "warm" | "violet";
}) {
  return (
    <article
      className={
        tone === "warm"
          ? "relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-amber-500/15 via-ghost-surface to-ghost-black p-7 sm:p-9"
          : "relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-violet-600/25 via-ghost-surface to-indigo-950/40 p-7 sm:p-9"
      }
    >
      <p className="font-heading text-6xl font-extrabold tracking-tight sm:text-7xl">
        <span className="text-gradient">
          <CountUp value={stat.value} suffix={stat.suffix} />
        </span>
      </p>
      <p className="mt-3 max-w-xs text-base text-zinc-200 sm:text-lg">{stat.label}</p>
      <p className="mt-2 text-sm text-zinc-400">{stat.description}</p>
      {tone === "violet" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 80"
          className="pointer-events-none absolute bottom-4 right-4 h-16 w-40 opacity-80"
        >
          <path
            className="draw-line"
            pathLength={1}
            d="M4 62 C 40 60, 60 58, 90 48 S 140 20, 236 8"
            fill="none"
            stroke="url(#spark)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="spark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#2563eb" />
              <stop offset="1" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <circle cx="236" cy="8" r="4" fill="#e879f9" />
        </svg>
      ) : null}
    </article>
  );
}
