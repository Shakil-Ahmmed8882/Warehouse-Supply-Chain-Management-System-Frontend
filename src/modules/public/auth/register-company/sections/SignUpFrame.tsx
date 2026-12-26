import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthFrame } from "../../components/AuthFrame";
import { RoadScene } from "../../components/RoadScene";

// Screen 2.1 with its form. Without the form the road is still empty, so the truck arrives once.
export function SignUpFrame(props: { children?: ReactNode }) {
  const { children } = props;

  return (
    <AuthFrame
      headline="Order, receive, sell and collect."
      line="One record of every piece."
      scene={children ? <RoadScene kind="load" /> : undefined}
    >
      {children ?? (
        <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading">
          <Skeleton className="h-16 w-3/4" />
          <Skeleton className="h-field rounded-full" />
          <Skeleton className="h-field rounded-full" />
          <Skeleton className="h-field rounded-full" />
          <Skeleton className="h-14 rounded-full" />
        </div>
      )}
    </AuthFrame>
  );
}
