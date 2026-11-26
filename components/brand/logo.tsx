import * as React from "react";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "primary" on white, "inverse" (white) on navy. */
  variant?: "primary" | "inverse";
  className?: string;
};

/**
 * TODO(logo): no logo files yet. When the SVGs arrive, copy them to public/
 * (e.g. movena-horizontal.svg and movena-horizontal-inverse.svg) and render them
 * here with next/image. Never retype the wordmark as text.
 */
export function Logo({ variant = "primary", className }: LogoProps) {
  const inverse = variant === "inverse";
  return (
    <span
      data-todo="logo"
      className={cn(
        "inline-flex h-8 w-[120px] items-center justify-center rounded border border-dashed text-[11px] font-medium uppercase tracking-[0.08em]",
        inverse ? "border-white/40 text-white/80" : "border-slate-300 bg-accent text-muted-foreground",
        className,
      )}
    >
      Logo mangler
    </span>
  );
}
