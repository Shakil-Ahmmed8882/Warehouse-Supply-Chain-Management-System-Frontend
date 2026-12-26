import { Suspense } from "react";
import { VerifyEmailSection, VerifySkeleton } from "./sections/VerifyEmailSection";

// Screen 2.2.
export function VerifyEmailHomeLayout() {
  return (
    <Suspense fallback={<VerifySkeleton />}>
      <VerifyEmailSection />
    </Suspense>
  );
}
