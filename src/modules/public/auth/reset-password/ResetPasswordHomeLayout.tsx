import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ResetFrame, ResetPasswordSection } from "./sections/ResetPasswordSection";

// Screen 2.5.
export function ResetPasswordHomeLayout() {
  const fallback = (
    <ResetFrame>
      <Skeleton className="h-96 w-full" aria-busy="true" aria-label="Loading" />
    </ResetFrame>
  );

  return (
    <Suspense fallback={fallback}>
      <ResetPasswordSection />
    </Suspense>
  );
}
