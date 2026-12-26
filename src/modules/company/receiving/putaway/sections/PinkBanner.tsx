import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// The pink picture top of this flow, standing on the road.
export function PinkBanner(props: { className?: string; children: ReactNode }) {
  const { className, children } = props;
  return (
    <div className={cn("shrink-0 overflow-hidden bg-primary text-on-primary", className)}>
      <div className="flex items-end justify-between gap-4 px-6 pt-5 sm:px-8">{children}</div>
      <div className="road h-4" />
    </div>
  );
}
