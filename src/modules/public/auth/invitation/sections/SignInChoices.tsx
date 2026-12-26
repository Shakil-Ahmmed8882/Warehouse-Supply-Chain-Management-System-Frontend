"use client";

import { User } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { FormError, TextField } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { useDraft } from "@/components/form/useDraft";
import { isApiError } from "@/lib/apiError";
import { signUpSchema } from "@/schemas/auth/sign-up.create.schema";
import { authErrorMessage } from "../../auth-errors";
import { AuthButton } from "../../components/AuthButton";
import { DemoMail } from "../../components/DemoMail";
import { TextButton } from "../../components/TextLink";
import { rememberEmail } from "../../pending-email";
import { useSendVerificationEmail, useSignIn, useSignUp } from "../../services/auth.service.hooks";
import { LockedEmail } from "./InvitationParts";

type TStep = "new" | "confirm" | "login";

// A person who is not signed in. Most invited people are new, so the new account comes first. The
// email is the invited one and cannot be changed.
export function SignInChoices(props: { email: string; expiresAt: string }) {
  const { email, expiresAt } = props;
  const [step, setStep] = useState<TStep>("new");

  if (step === "confirm") return <ConfirmEmail email={email} onDone={() => setStep("login")} />;
  return (
    <>
      <LockedEmail email={email} expiresAt={expiresAt} />
      {step === "new" ? (
        <NewPersonForm
          email={email}
          onDone={() => setStep("confirm")}
          other={<TextButton onClick={() => setStep("login")}>I already have a login</TextButton>}
        />
      ) : (
        <LoginForm
          email={email}
          onUnconfirmed={() => setStep("confirm")}
          other={<TextButton onClick={() => setStep("new")}>I am new here</TextButton>}
        />
      )}
    </>
  );
}

type TNewPersonFormProps = {
  email: string;
  onDone: () => void;
  // The way to the other form.
  other: ReactNode;
};

export function NewPersonForm(props: TNewPersonFormProps) {
  const { email, onDone, other } = props;
  const signUp = useSignUp();
  const draft = useDraft({ name: "", password: "" });
  const { name, password } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = signUpSchema.safeParse({ name, email, password });
    if (!result.success) {
      const fields = z.flattenError(result.error).fieldErrors;
      draft.setErrors(
        Object.fromEntries(Object.entries(fields).map(([key, list]) => [key, list?.[0] ?? ""])),
      );
      return;
    }
    signUp.mutate(result.data, {
      onSuccess: () => {
        rememberEmail(email);
        onDone();
      },
      onError: (error) => draft.setFormError(authErrorMessage(error)),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <TextField
        label="Your name"
        placeholder="Rahim Uddin"
        icon={User}
        autoComplete="name"
        autoFocus
        maxLength={120}
        value={name}
        error={draft.errors.name}
        onChange={(value) => draft.set("name", value)}
      />
      <PasswordField
        label="Password"
        placeholder="12 characters or more"
        autoComplete="new-password"
        maxLength={128}
        value={password}
        error={draft.errors.password}
        onChange={(value) => draft.set("password", value)}
      />
      <FormError message={draft.formError} />
      <AuthButton type="submit" isLoading={signUp.isPending}>
        Create my account
      </AuthButton>
      {other}
    </form>
  );
}

export function ConfirmEmail(props: { email: string; onDone: () => void }) {
  const { email, onDone } = props;
  const send = useSendVerificationEmail();

  return (
    <>
      <p role="status" className="text-body-md">
        Confirm your email: open the link we sent to{" "}
        <strong className="wrap-anywhere">{email}</strong>, then come back here.
      </p>
      <DemoMail email={email} />
      <AuthButton onClick={onDone}>I have confirmed, log in</AuthButton>
      <TextButton
        isLoading={send.isPending}
        disabled={send.isSuccess}
        onClick={() => send.mutate(email)}
      >
        {send.isSuccess ? "Link sent again" : "Send the link again"}
      </TextButton>
      <FormError message={send.isError ? authErrorMessage(send.error) : ""} />
    </>
  );
}

function LoginForm(props: { email: string; onUnconfirmed: () => void; other: ReactNode }) {
  const { email, onUnconfirmed, other } = props;
  const signIn = useSignIn();
  const draft = useDraft({ password: "" });
  const { password } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      draft.setErrors({ password: "Enter your password." });
      return;
    }
    signIn.mutate(
      { email, password, rememberMe: true },
      {
        onError: (error) => {
          if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") return onUnconfirmed();
          draft.setFormError(authErrorMessage(error));
        },
      },
    );
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <PasswordField
        label="Password"
        placeholder="Your password"
        autoComplete="current-password"
        autoFocus
        value={password}
        error={draft.errors.password}
        onChange={(value) => draft.set("password", value)}
      />
      <FormError message={draft.formError} />
      <AuthButton type="submit" isLoading={signIn.isPending || signIn.isSuccess}>
        Log in
      </AuthButton>
      {other}
    </form>
  );
}
