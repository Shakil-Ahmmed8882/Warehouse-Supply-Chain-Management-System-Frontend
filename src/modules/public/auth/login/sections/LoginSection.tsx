"use client";

import { Mail } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, type FormEvent } from "react";
import { FormError, TextField } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { useDraft } from "@/components/form/useDraft";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Checkbox } from "@/components/ui/checkbox";
import { env } from "@/configs/env_config";
import { isApiError } from "@/lib/apiError";
import { authErrorMessage } from "../../auth-errors";
import { AuthButton } from "../../components/AuthButton";
import { AuthHeading } from "../../components/AuthHeading";
import { GoogleButton } from "../../components/GoogleButton";
import { TextLink } from "../../components/TextLink";
import { readEmail, rememberEmail } from "../../pending-email";
import { useSignIn } from "../../services/auth.service.hooks";

// Only loaded when NEXT_PUBLIC_DEMO_LOGIN is on, so its logins stay out of every other page load.
const DemoLoginPanel = dynamic(() =>
  import("../demo/DemoLoginPanel").then((module) => module.DemoLoginPanel),
);

type TLoginSectionProps = {
  // Shown above the form, for example after the password was changed.
  notice: string | null;
  // A failure from before this page, for example at Google.
  problem: string | null;
};

// Screen 2.3.
export function LoginSection(props: TLoginSectionProps) {
  const { notice, problem } = props;
  const signIn = useSignIn();
  const draft = useDraft({ email: readEmail(), password: "" });
  const { email, password } = draft.values;
  const [rememberMe, setRememberMe] = useState(true);
  const [isUnconfirmed, setUnconfirmed] = useState(false);
  // Stays locked while LoginGate opens the workspace.
  const isLeaving = signIn.isSuccess;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (signIn.isPending || isLeaving) return;
    setUnconfirmed(false);
    const address = email.trim();
    if (!address || !password) {
      draft.setErrors({
        ...(address ? {} : { email: "Enter your email." }),
        ...(password ? {} : { password: "Enter your password." }),
      });
      return;
    }
    signIn.mutate(
      { email: address, password, rememberMe },
      {
        onError: (error) => {
          if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") {
            rememberEmail(address);
            setUnconfirmed(true);
            return;
          }
          draft.setFormError(authErrorMessage(error));
        },
      },
    );
  };

  return (
    <>
      <AuthHeading title="Welcome back" line="Log in to your warehouse." />
      {notice ? (
        <p role="status" className="rounded-md bg-success-soft px-4 py-3 text-body-sm text-success">
          {notice}
        </p>
      ) : null}
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Email"
          placeholder="you@company.com"
          type="email"
          icon={Mail}
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          autoFocus
          value={email}
          error={draft.errors.email}
          onChange={(value) => draft.set("email", value)}
        />
        <PasswordField
          label="Password"
          placeholder="Your password"
          autoComplete="current-password"
          value={password}
          error={draft.errors.password}
          onChange={(value) => draft.set("password", value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2.5 text-body-sm">
            <Checkbox
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
              className="accent-ink"
            />
            Keep me logged in
          </label>
          <span className="text-body-sm" onClickCapture={() => rememberEmail(email.trim())}>
            <TextLink href="/forgot-password">Forgot password?</TextLink>
          </span>
        </div>
        <FormError message={draft.formError || (problem ?? "")} />
        {isUnconfirmed ? (
          <p
            role="alert"
            className="rounded-md bg-warning-soft px-4 py-3 text-body-sm text-warning"
          >
            Confirm your email first. <TextLink href="/verify-email">Send the link again</TextLink>
          </p>
        ) : null}
        <AuthButton type="submit" isLoading={signIn.isPending || isLeaving}>
          Log in
        </AuthButton>
      </form>
      <GoogleButton disabled={signIn.isPending || isLeaving} />
      <p className="text-center text-body-sm text-muted">
        New to StockFlow? <TextLink href="/register-company">Start free trial</TextLink>
      </p>
      <ShowIf condition={env.demoLogin}>
        <DemoLoginPanel
          onSelect={(demoEmail, demoPassword) => {
            draft.set("email", demoEmail);
            draft.set("password", demoPassword);
          }}
        />
      </ShowIf>
    </>
  );
}
