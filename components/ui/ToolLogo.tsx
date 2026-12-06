import type { CSSProperties } from "react";
import type { Tool } from "@/data/tools";
import { cn } from "@/lib/utils";

/** Pravi logo alata. Jednobojni znakovi se boje u brend boju, Figma ostaje u boji. */
export function ToolLogo({ tool, className }: { tool: Tool; className?: string }) {
  if (!tool.tint) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={tool.logo} alt="" className={cn("object-contain", className)} />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn("inline-block", className)}
      style={
        {
          backgroundColor: tool.color,
          WebkitMaskImage: `url(${tool.logo})`,
          maskImage: `url(${tool.logo})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        } as CSSProperties
      }
    />
  );
}
