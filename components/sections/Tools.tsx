import type { CSSProperties } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ToolLogo } from "@/components/ui/ToolLogo";
import { sectionIds } from "@/data/navigation";
import { tools, toolsCopy, type Tool } from "@/data/tools";
import { cn } from "@/lib/utils";

const TOOL_WASH: Record<string, string> = {
  photoshop:
    "bg-[radial-gradient(120%_140%_at_0%_0%,rgba(49,168,255,0.62),rgba(8,16,32,0.12)_46%,#070b16_74%)]",
  aftereffects:
    "bg-[radial-gradient(125%_110%_at_100%_0%,rgba(153,153,255,0.5),rgba(16,12,36,0.1)_48%,#070b16_78%)]",
  premiere:
    "bg-[radial-gradient(125%_120%_at_0%_0%,rgba(129,140,248,0.5),rgba(12,14,36,0.1)_48%,#070b16_78%)]",
  figma:
    "bg-[radial-gradient(130%_120%_at_100%_0%,rgba(162,89,255,0.5),rgba(18,8,28,0.1)_46%,#070b16_78%)]",
  blender:
    "bg-[radial-gradient(125%_120%_at_0%_100%,rgba(232,125,13,0.5),rgba(24,12,4,0.1)_48%,#070b16_78%)]",
};

function ToolIcon({ tool, large = false }: { tool: Tool; large?: boolean }) {
  const appIcon = tool.logo.endsWith(".png");
  return (
    <span
      className={cn(
        "service-icon relative z-10 grid shrink-0 place-items-center overflow-hidden rounded-[1.15rem] shadow-[0_16px_36px_-16px_rgba(0,0,0,0.85)]",
        large ? "size-24 rounded-[1.4rem] sm:size-28" : "size-14",
        appIcon ? "" : "bg-black/50",
      )}
    >
      <ToolLogo tool={tool} className={appIcon ? "size-full object-cover" : large ? "size-14" : "size-8"} />
    </span>
  );
}

/** Alati unutar sekcije usluga. Photoshop je izdvojen, ostali idu u jedan red. */
export function Tools() {
  const [lead, ...rest] = tools;

  return (
    <div id={sectionIds.tools} className="relative mt-10 sm:mt-12">
      <Reveal className="relative mb-6 max-w-4xl">
        <h3
          id={`${sectionIds.tools}-naslov`}
          className="text-left font-heading text-3xl font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-5xl"
        >
          {toolsCopy.title}
        </h3>
      </Reveal>

        {lead ? (
          <Reveal>
            <article
              className={cn(
                "service-card relative flex flex-col items-start gap-6 rounded-[1.6rem] border border-white/10 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:flex-row sm:items-center sm:p-8",
                TOOL_WASH[lead.id],
              )}
              style={{ "--service-glow": lead.color } as CSSProperties}
            >
              <ToolIcon tool={lead} large />
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7dd3fc]">{lead.usage}</p>
                <h3 className="mt-2 font-heading text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
                  {lead.name.replace("Adobe ", "")}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-300">{lead.description}</p>
              </div>
            </article>
          </Reveal>
        ) : null}

        <Stagger as="ul" className="relative mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {rest.map((tool) => (
            <StaggerItem as="li" key={tool.id} className="h-full">
              <article
                className={cn(
                  "service-card flex h-full flex-col rounded-[1.4rem] border border-white/10 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5",
                  TOOL_WASH[tool.id],
                )}
                style={{ "--service-glow": tool.color } as CSSProperties}
              >
                <ToolIcon tool={tool} />
                <h3 className="relative z-10 mt-4 font-heading text-lg font-bold text-white">
                  {tool.name.replace("Adobe ", "")}
                </h3>
                <p className="relative z-10 mt-1.5 text-sm leading-relaxed text-zinc-400">{tool.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
    </div>
  );
}
