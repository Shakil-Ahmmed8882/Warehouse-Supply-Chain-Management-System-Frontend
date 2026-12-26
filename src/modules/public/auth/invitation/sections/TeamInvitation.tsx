"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormError } from "@/components/form/FormField";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { getHomeRoute } from "@/modules/shared/session/home-route";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import type { TInvitationLookup } from "@/types/session/invitation.types";
import { AuthButton } from "../../components/AuthButton";
import { AuthFrame } from "../../components/AuthFrame";
import { AuthHeading } from "../../components/AuthHeading";
import { RoadScene } from "../../components/RoadScene";
import { clearPendingInvitation } from "../pending-invitation";
import { useAcceptInvitation } from "../services/invitation.service.hooks";
import { InvitationSkeleton, LockedEmail, OtherAccount } from "./InvitationParts";
import { SignInChoices } from "./SignInChoices";

type TTeamInvitationProps = { token: string; invitation: TInvitationLookup };

// Screen 2.7: a new member of the team.
export function TeamInvitation(props: TTeamInvitationProps) {
  const { token, invitation } = props;
  const { companyName } = invitation;

  return (
    <AuthFrame
      headline={`${companyName} is waiting for you`}
      scene={<RoadScene kind="open" company={companyName} />}
    >
      <AuthHeading
        title={`Welcome to ${companyName}`}
        line="Not for you? Close this page. Nothing happens until you accept."
      />
      <SmoothResizeWrapper>
        {/* The padding keeps focus rings inside the measured box. */}
        <div className="-m-1 flex flex-col gap-4 p-1">
          <Answer token={token} invitation={invitation} />
        </div>
      </SmoothResizeWrapper>
    </AuthFrame>
  );
}

function Answer(props: TTeamInvitationProps) {
  const { token, invitation } = props;
  const { companyName, invitedEmail, expiresAt } = invitation;
  const me = useMe({ skipAuthRedirect: true });
  const router = useRouter();
  const accept = useAcceptInvitation();

  if (me.isPending) return <InvitationSkeleton />;

  const signedInEmail = me.data?.user.email;
  if (!signedInEmail) return <SignInChoices email={invitedEmail} expiresAt={expiresAt} />;
  if (signedInEmail.toLowerCase() !== invitedEmail.toLowerCase()) {
    return <OtherAccount signedInEmail={signedInEmail} invitedEmail={invitedEmail} />;
  }

  const join = () => {
    accept.mutate(token, {
      onSuccess: ({ me: joined }) => {
        clearPendingInvitation();
        router.replace(getHomeRoute(joined));
      },
    });
  };

  return (
    <>
      <LockedEmail email={invitedEmail} expiresAt={expiresAt} />
      <FormError message={accept.isError ? accept.error.message : ""} />
      <AuthButton isLoading={accept.isPending || accept.isSuccess} onClick={join}>
        Join {companyName}
        <ArrowRight aria-hidden="true" />
      </AuthButton>
    </>
  );
}
