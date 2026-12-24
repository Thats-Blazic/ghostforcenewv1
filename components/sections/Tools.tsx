import { ToolLogo } from "@/components/ui/ToolLogo";
import { sectionIds } from "@/data/navigation";
import { tools, toolsCopy } from "@/data/tools";
import { cn } from "@/lib/utils";

/** Alati su jedan red unutar sekcije usluga. Podaci: `data/tools.ts`. */
export function Tools() {
  return (
    <div id={sectionIds.tools} className="mt-16 border-t border-ghost-line pt-10">
      <h3 className="font-heading text-2xl font-black uppercase italic tracking-tight sm:text-3xl">{toolsCopy.title}</h3>
      <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
        {tools.map((tool) => {
          const appIcon = tool.logo.endsWith(".png");
          return (
            <li key={tool.id} className="flex items-center gap-3.5">
              <span
                className={cn(
                  "grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl",
                  !appIcon && "border border-ghost-line bg-ghost-surface",
                )}
              >
                <ToolLogo tool={tool} className={appIcon ? "size-full object-cover" : "size-8"} />
              </span>
              <span>
                <span className="block font-bold leading-tight">{tool.name.replace("Adobe ", "")}</span>
                <span className="mt-0.5 block text-sm leading-snug text-zinc-400">{tool.usage}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
