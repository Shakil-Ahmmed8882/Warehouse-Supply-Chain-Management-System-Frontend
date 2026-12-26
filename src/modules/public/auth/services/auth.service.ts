import { z } from "zod";
import { authRequest } from "@/lib/authClient";
import { keepDemoMail } from "../demo-mail";

// Every Better Auth call of the app. The cookie is set by the response; nothing is stored by hand.

export async function signUp(input: {
  name: string;
  email: string;
  password: string;
}): Promise<void> {
  // The backend answers the same for a known address, so nothing is revealed.
  keepDemoMail(await authRequest("/sign-up/email", input));
}

export async function signIn(input: {
  email: string;
  password: string;
  rememberMe: boolean;
}): Promise<void> {
  await authRequest("/sign-in/email", input);
}

const googlePageSchema = z.object({ url: z.url({ hostname: /^accounts\.google\.com$/ }) });

// Answers with the Google page to open. Both ways back end on /login: it opens the workspace of a
// signed-in person and explains a failure.
export async function startGoogleSignIn(): Promise<string> {
  const callbackURL =
    window.location.pathname === "/login" ? `/login${window.location.search}` : "/login";
  const answer = await authRequest("/sign-in/social", {
    provider: "google",
    callbackURL,
    errorCallbackURL: "/login",
  });
  return googlePageSchema.parse(answer).url;
}

export async function sendVerificationEmail(email: string): Promise<void> {
  keepDemoMail(await authRequest("/send-verification-email", { email }));
}

export async function requestPasswordReset(email: string): Promise<void> {
  keepDemoMail(await authRequest("/request-password-reset", { email }));
}

export async function resetPassword(input: { token: string; newPassword: string }): Promise<void> {
  await authRequest("/reset-password", input);
}
