"use client";

import { Mail, MailCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { FormError, TextField } from "@/components/form/FormField";
import { useDraft } from "@/components/form/useDraft";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@/components/navigation/Link";
import { isApiError } from "@/lib/apiError";
import { authErrorMessage } from "../../auth-errors";
import { AuthButton } from "../../components/AuthButton";
import { AuthFrame } from "../../components/AuthFrame";
import { AuthHeading } from "../../components/AuthHeading";
import { DemoMail } from "../../components/DemoMail";
import { RoadScene } from "../../components/RoadScene";
import { TextButton, TextLink } from "../../components/TextLink";
import { readEmail, rememberEmail } from "../../pending-email";
import { useSendVerificationEmail } from "../../services/auth.service.hooks";
import { useCountdown } from "../../useCountdown";
import { inboxOf } from "../inbox";

const WAIT_SECONDS = 60;
const neverChanges = () => () => {};

// Screen 2.2. The link in the email comes back with `verified=1`, and with `error` when it is old.
export function VerifyEmailSection() {
  const search = useSearchParams();
  // `null` until the browser has been asked.
  const email = useSyncExternalStore(neverChanges, readEmail, () => null);

  if (search.has("error")) {
    return (
      <AuthFrame
        headline="Ask for a new one. It takes a minute."
        scene={<RoadScene kind="broken" />}
      >
        <AuthHeading title="This link was used or is too old" />
        <SendForm key={email} startEmail={email ?? ""} />
        <ConfirmedAlready />
      </AuthFrame>
    );
  }
  if (search.has("verified")) {
    return (
      <AuthFrame
        headline="Every order and every shelf, one login."
        scene={<RoadScene kind="arrive" />}
      >
        <AuthHeading title="Your email is confirmed" line="You can log in now." />
        <AuthButton asChild>
          <Link href="/login">Log in</Link>
        </AuthButton>
      </AuthFrame>
    );
  }
  if (email === null) return <VerifySkeleton />;
  return (
    <AuthFrame headline="Confirm it is you" scene={<RoadScene kind="gate" />}>
      {email === "" ? (
        <>
          <AuthHeading
            title="Get the link again"
            line="Type your email. We send a link to confirm it."
          />
          <SendForm startEmail="" />
        </>
      ) : (
        <Waiting email={email} />
      )}
      <ConfirmedAlready />
    </AuthFrame>
  );
}

function ConfirmedAlready() {
  return (
    <p className="text-center text-body-sm text-muted">
      Confirmed already? <TextLink href="/login">Log in</TextLink>
    </p>
  );
}

function Waiting(props: { email: string }) {
  const { email } = props;
  const router = useRouter();
  const send = useSendVerificationEmail();
  const wait = useCountdown(WAIT_SECONDS);
  const [message, setMessage] = useState("");

  const sendAgain = () => {
    setMessage("");
    send.mutate(email, {
      onSuccess: () => wait.restart(),
      onError: (error) => {
        setMessage(authErrorMessage(error));
        if (isApiError(error) && error.kind === "rate-limited") wait.restart();
      },
    });
  };

  return (
    <>
      <AuthHeading
        title="Open the link we sent"
        line={
          <>
            It went to <strong className="font-semibold wrap-anywhere text-ink">{email}</strong>.
          </>
        }
      />
      <SmoothResizeWrapper>
        <div className="flex flex-col gap-4">
          <DemoMail email={email} />
          <AuthButton asChild>
            <a href={inboxOf(email)} target="_blank" rel="noreferrer">
              Open my email
            </a>
          </AuthButton>
          <div className="flex items-center justify-center gap-1 pt-1 text-body-sm text-muted">
            Nothing yet?
            {wait.left > 0 ? (
              <span className="tabular-nums">
                Send again in {Math.floor(wait.left / 60)}:{String(wait.left % 60).padStart(2, "0")}
              </span>
            ) : (
              <TextButton isLoading={send.isPending} onClick={sendAgain}>
                Send again
              </TextButton>
            )}
          </div>
          <FormError message={message} />
        </div>
      </SmoothResizeWrapper>
      <div className="-mt-4 flex items-center justify-center gap-1 text-body-sm text-muted">
        Wrong address?
        <TextButton
          onClick={() => {
            rememberEmail("");
            router.push("/register-company");
          }}
        >
          Change
        </TextButton>
      </div>
    </>
  );
}

function SendForm(props: { startEmail: string }) {
  const { startEmail } = props;
  const send = useSendVerificationEmail();
  const draft = useDraft({ email: startEmail });
  const { email } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (!address) {
      draft.setErrors({ email: "Enter your email." });
      return;
    }
    send.mutate(address, {
      onSuccess: () => rememberEmail(address),
      onError: (error) => draft.setFormError(authErrorMessage(error)),
    });
  };

  if (send.isSuccess) {
    return (
      <div className="flex flex-col gap-4">
        <p
          role="status"
          className="flex items-start gap-3 rounded-md bg-success-soft px-4 py-3 text-body-sm text-success"
        >
          <MailCheck className="size-5 shrink-0" aria-hidden="true" />
          If {email.trim()} has an account that waits to be confirmed, the link is on its way.
        </p>
        <DemoMail email={email.trim()} />
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <TextField
        label="Email"
        placeholder="you@company.com"
        type="email"
        icon={Mail}
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        value={email}
        error={draft.errors.email}
        onChange={(value) => draft.set("email", value)}
      />
      <FormError message={draft.formError} />
      <AuthButton type="submit" isLoading={send.isPending}>
        Send the link
      </AuthButton>
    </form>
  );
}

export function VerifySkeleton() {
  return (
    <AuthFrame headline="Confirm it is you">
      <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-14 w-full rounded-full" />
      </div>
    </AuthFrame>
  );
}
