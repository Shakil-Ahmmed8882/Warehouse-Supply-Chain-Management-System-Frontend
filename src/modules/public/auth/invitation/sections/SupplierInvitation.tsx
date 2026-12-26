"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FormError } from "@/components/form/FormField";
import { PasswordField } from "@/components/form/PasswordField";
import { useDraft } from "@/components/form/useDraft";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { isApiError } from "@/lib/apiError";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import type { TInvitationLookup } from "@/types/session/invitation.types";
import { authErrorMessage } from "../../auth-errors";
import { AuthButton } from "../../components/AuthButton";
import { AuthFrame } from "../../components/AuthFrame";
import { AuthHeading } from "../../components/AuthHeading";
import { RoadScene } from "../../components/RoadScene";
import { TextButton } from "../../components/TextLink";
import { clearPendingInvitation } from "../pending-invitation";
import { useAcceptInvitation, useSignInAndAccept } from "../services/invitation.service.hooks";
import { InvitationSkeleton, LockedEmail, OtherAccount } from "./InvitationParts";
import { ConfirmEmail, NewPersonForm } from "./SignInChoices";

type TStep = "login" | "new" | "confirm";

// Screen 18.1: a supplier says yes to a company that wants to send orders here.
export function SupplierInvitation(props: { token: string; invitation: TInvitationLookup }) {
  const { token, invitation } = props;
  const { companyName, invitedEmail, expiresAt } = invitation;
  const me = useMe({ skipAuthRedirect: true });
  const router = useRouter();
  const [step, setStep] = useState<TStep>("login");
  const openPortal = () => {
    clearPendingInvitation();
    router.replace("/portal/dashboard");
  };
  // Both live here: signing in changes what is shown below, and the request must survive that.
  const signInAndAccept = useSignInAndAccept(token, openPortal);
  const accept = useAcceptInvitation();
  const isJoining = signInAndAccept.isPending || signInAndAccept.isSuccess;

  const signedInEmail = isJoining ? undefined : me.data?.user.email;
  const isInvitee = signedInEmail?.toLowerCase() === invitedEmail.toLowerCase();
  const title = !signedInEmail
    ? step === "login"
      ? "Log in to say yes"
      : "Create your login"
    : "Say yes";

  return (
    <AuthFrame
      headline="Their orders, your answer."
      line={`See what ${companyName} wants, promise a day, and follow what they owe you.`}
      scene={<RoadScene kind="delivery" company={companyName} />}
    >
      <AuthHeading title={title} line={`${companyName} wants to send you orders here.`} />
      <SmoothResizeWrapper>
        <div className="-m-1 flex flex-col gap-4 p-1">
          {me.isPending ? (
            <InvitationSkeleton />
          ) : signedInEmail ? (
            isInvitee ? (
              <>
                <p className="text-body-md text-muted">
                  You are logged in as <span className="wrap-anywhere">{signedInEmail}</span>.
                </p>
                <FormError message={accept.isError ? accept.error.message : ""} />
                <AuthButton
                  isLoading={accept.isPending || accept.isSuccess}
                  onClick={() => accept.mutate(token, { onSuccess: openPortal })}
                >
                  Accept
                  <ArrowRight aria-hidden="true" />
                </AuthButton>
              </>
            ) : (
              <OtherAccount signedInEmail={signedInEmail} invitedEmail={invitedEmail} />
            )
          ) : step === "new" ? (
            <>
              <LockedEmail email={invitedEmail} expiresAt={expiresAt} />
              <NewPersonForm
                email={invitedEmail}
                onDone={() => setStep("confirm")}
                other={
                  <TextButton onClick={() => setStep("login")}>I already have a login</TextButton>
                }
              />
            </>
          ) : step === "confirm" ? (
            <ConfirmEmail email={invitedEmail} onDone={() => setStep("login")} />
          ) : (
            <LoginAndAccept
              email={invitedEmail}
              expiresAt={expiresAt}
              isJoining={isJoining}
              onSubmit={(password, onError) =>
                signInAndAccept.mutate({ email: invitedEmail, password }, { onError })
              }
              onUnconfirmed={() => setStep("confirm")}
              onCreate={() => setStep("new")}
            />
          )}
        </div>
      </SmoothResizeWrapper>
    </AuthFrame>
  );
}

type TLoginAndAcceptProps = {
  email: string;
  expiresAt: string;
  isJoining: boolean;
  onSubmit: (password: string, onError: (error: unknown) => void) => void;
  onUnconfirmed: () => void;
  onCreate: () => void;
};

function LoginAndAccept(props: TLoginAndAcceptProps) {
  const { email, expiresAt, isJoining, onSubmit, onUnconfirmed, onCreate } = props;
  const draft = useDraft({ password: "" });
  const { password } = draft.values;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      draft.setErrors({ password: "Enter your password." });
      return;
    }
    onSubmit(password, (error) => {
      if (isApiError(error) && error.code === "EMAIL_NOT_VERIFIED") return onUnconfirmed();
      draft.setFormError(authErrorMessage(error));
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <LockedEmail email={email} expiresAt={expiresAt} />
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
      <AuthButton type="submit" isLoading={isJoining}>
        Log in and accept
      </AuthButton>
      <div className="flex flex-wrap items-center justify-center gap-1 text-body-sm text-muted">
        No login yet?
        <TextButton onClick={onCreate}>Create one</TextButton>
      </div>
    </form>
  );
}
