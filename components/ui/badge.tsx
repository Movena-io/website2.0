import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Classes from the app's components/ui/badge.tsx (app design report, section 5a).
const badgeVariants = cva(
  "inline-flex items-center rounded-sm border border-transparent px-2 py-0.5 text-[11px] font-normal transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-neutral-100 text-neutral-700",
        destructive: "bg-red-600/[0.06] text-red-800",
        outline: "border-border text-foreground bg-transparent",
        success: "bg-green-600/[0.06] text-green-800",
        warning: "bg-amber-600/[0.06] text-amber-800",
        error: "bg-red-600/[0.06] text-red-800",
        neutral: "bg-neutral-100 text-neutral-700",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
