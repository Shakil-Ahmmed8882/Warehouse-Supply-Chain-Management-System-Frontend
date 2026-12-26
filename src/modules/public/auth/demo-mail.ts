import { z } from "zod";

// A demo server without a mailbox puts the email it just sent into its answer (DEMO_MAIL_IN_RESPONSE
// in the backend, refused in production). Every other server sends nothing here.
const demoMailSchema = z.object({
  demoMail: z.object({
    to: z.string(),
    subject: z.string(),
    link: z.url({ protocol: /^https?$/ }),
  }),
});
export type TDemoMail = z.infer<typeof demoMailSchema>["demoMail"];

// Kept in memory only: the link opens an account.
let latest: TDemoMail | null = null;
const listeners = new Set<() => void>();

export function keepDemoMail(answer: unknown) {
  const result = demoMailSchema.safeParse(answer);
  latest = result.success ? result.data.demoMail : null;
  listeners.forEach((listener) => listener());
}

export function readDemoMail(): TDemoMail | null {
  return latest;
}

export function subscribeDemoMail(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
