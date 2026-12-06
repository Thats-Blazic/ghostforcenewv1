import { getTool, tools, type ToolId } from "@/data/tools";
import { cn } from "@/lib/utils";
import { ToolLogo } from "./ToolLogo";

/** Mali badge sa logom i nazivom alata (npr. na karticama usluga). */
export function ToolBadge({ id }: { id: ToolId }) {
  const tool = getTool(id);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200">
      <ToolLogo tool={tool} className="size-3.5 shrink-0" />
      {tool.name.replace("Adobe ", "")}
    </span>
  );
}

/** Tekstualni badge u istom stilu (za tehnologije koje nisu u listi alata). */
export function TextBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200">
      {children}
    </span>
  );
}

/**
 * Red sa pravim logoima alata (hero).
 * Prigušeni su, a na hover dobijaju punu boju.
 */
export function ToolLogoRow({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
      {tools.map((tool) => (
        <li key={tool.id} title={tool.name}>
          <span className="group/tool grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition duration-300 hover:border-white/25 hover:bg-white/[0.08]">
            <ToolLogo
              tool={tool}
              className="size-7 opacity-70 transition duration-300 group-hover/tool:scale-110 group-hover/tool:opacity-100"
            />
            <span className="sr-only">{tool.name}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
