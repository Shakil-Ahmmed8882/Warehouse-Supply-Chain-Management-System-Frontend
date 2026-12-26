"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import { rememberEmail } from "../../pending-email";
import { getStartRoute } from "../start-route";
import { LoginSection } from "./LoginSection";
import { LoginSkeleton } from "./LoginSkeleton";

// Waits for the session check, so a signed-in person never sees the form. It also opens the start
// page after a login, whether with a password or with Google.
export function LoginGate() {
  const router = useRouter();
  const search = useSearchParams();
  const me = useMe({ skipAuthRedirect: true });
  const home = me.data ? getStartRoute(me.data, search) : null;
  const email = me.data?.user.email;

  useEffect(() => {
    if (!home || !email) return;
    // The next login form offers this address, not an older one.
    rememberEmail(email);
    router.replace(home);
  }, [home, email, router]);

  if (me.isPending || home) return <LoginSkeleton />;

  const notice = search.has("reset") ? "Password changed. Log in with the new one." : null;
  // Google adds its own code; the person only needs to know what to do.
  const problem = search.has("error")
    ? "Google login did not work. Try again, or use your email and password."
    : null;
  return <LoginSection notice={notice} problem={problem} />;
}
