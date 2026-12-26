"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent, ReactNode } from "react";
import { FormError } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { useDraft } from "@/components/form/useDraft";
import { Link } from "@/components/navigation/Link";
import { isApiError } from "@/lib/apiError";
import { passwordMinLength } from "@/schemas/auth/password.schema";
import { authErrorMessage } from "../../auth-errors";
import { AuthButton } from "../../components/AuthButton";
import { AuthFrame } from "../../components/AuthFrame";
import { AuthHeading } from "../../components/AuthHeading";
import { RoadScene } from "../../components/RoadScene";
import { TextLink } from "../../components/TextLink";
import { useResetPassword } from "../../services/auth.service.hooks";

const DIFFERENT = "The two passwords are different";

// Screen 2.5.
export function ResetPasswordSection() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const reset = useResetPassword();
  const draft = useDraft({ password: "", again: "" });
  const { password, again } = draft.values;

  const isDead =
    reset.error !== null && isApiError(reset.error) && reset.error.code === "INVALID_TOKEN";
  if (!token || isDead) {
    return (
      <DeadLink title={token ? "This link was used or is too old" : "This link is incomplete"} />
    );
  }

  // Shown as soon as the second typing goes another way than the first.
  const differs = again !== "" && !password.startsWith(again);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < passwordMinLength) {
      draft.setErrors({ password: `Use at least ${passwordMinLength} characters.` });
      return;
    }
    if (password !== again) {
      draft.setErrors({ again: DIFFERENT });
      return;
    }
    reset.mutate(
      { token, newPassword: password },
      {
        onSuccess: () => router.replace("/login?reset=1"),
        onError: (error) => draft.setFormError(authErrorMessage(error)),
      },
    );
  };

  return (
    <ResetFrame scene={<RoadScene kind="unlocked" />}>
      <AuthHeading title="Choose a new password" />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <PasswordField
          label="New password"
          placeholder="12 characters or more"
          autoComplete="new-password"
          autoFocus
          maxLength={128}
          value={password}
          error={draft.errors.password}
          onChange={(value) => draft.set("password", value)}
        />
        <PasswordField
          label="Type it again"
          placeholder="The same password"
          autoComplete="new-password"
          maxLength={128}
          value={again}
          error={draft.errors.again ?? (differs ? DIFFERENT : undefined)}
          onChange={(value) => draft.set("again", value)}
        />
        <FormError message={draft.formError} />
        <AuthButton type="submit" className="mt-2" isLoading={reset.isPending || reset.isSuccess}>
          Save and log in
        </AuthButton>
      </form>
    </ResetFrame>
  );
}

export function ResetFrame(props: { scene?: ReactNode; children: ReactNode }) {
  const { scene, children } = props;
  return (
    <AuthFrame
      headline="Shared computer?"
      line="Do not let the browser remember your password. Turn off “Keep me logged in” too."
      scene={scene}
    >
      {children}
    </AuthFrame>
  );
}

function DeadLink(props: { title: string }) {
  const { title } = props;
  return (
    <AuthFrame headline="Ask for a new one. It takes a minute." scene={<RoadScene kind="broken" />}>
      <AuthHeading title={title} />
      <AuthButton asChild>
        <Link href="/forgot-password">Get a new link</Link>
      </AuthButton>
      <p className="text-center text-body-sm">
        <TextLink href="/login">Back to log in</TextLink>
      </p>
    </AuthFrame>
  );
}
