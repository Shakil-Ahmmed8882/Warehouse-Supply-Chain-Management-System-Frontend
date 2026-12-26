import { Suspense } from "react";
import { AuthFrame } from "../components/AuthFrame";
import { RoadScene } from "../components/RoadScene";
import { LoginGate } from "./sections/LoginGate";
import { LoginSkeleton } from "./sections/LoginSkeleton";

// Screen 2.3.
export function LoginHomeLayout() {
  return (
    <AuthFrame
      headline="Every order and every shelf, one login."
      line="Pick up where you left off, on any computer or phone."
      scene={<RoadScene kind="arrive" />}
    >
      <Suspense fallback={<LoginSkeleton />}>
        <LoginGate />
      </Suspense>
    </AuthFrame>
  );
}
