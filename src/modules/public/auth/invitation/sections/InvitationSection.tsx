"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";
import { isApiError } from "@/lib/apiError";
import { AuthFrame } from "../../components/AuthFrame";
import { AuthHeading } from "../../components/AuthHeading";
import { RoadScene } from "../../components/RoadScene";
import { TextLink } from "../../components/TextLink";
import { clearPendingInvitation } from "../pending-invitation";
import { useInvitationLookup } from "../services/invitation.service.hooks";
import { useInvitationToken } from "../useInvitationToken";
import { InvitationSkeleton } from "./InvitationParts";

// The invitation page before an invitation is known: still loading, or a link that does not work.
export function InvitationSection() {
  const { token, ready } = useInvitationToken();
  const lookup = useInvitationLookup(token);
  const isGone = isApiError(lookup.error) && lookup.error.kind === "not-found";
  const isLoading = !ready || (token !== null && lookup.isPending);

  useEffect(() => {
    if (isGone) clearPendingInvitation();
  }, [isGone]);

  return (
    <AuthFrame
      headline="Order, receive, sell and collect."
      line="One record of every piece."
      scene={isLoading ? undefined : <RoadScene kind="broken" />}
    >
      {isLoading ? (
        <InvitationSkeleton />
      ) : (
        <>
          <Problem error={lookup.error} onRetry={() => lookup.refetch()} />
          <p className="text-body-sm">
            <TextLink href="/login">Go to log in</TextLink>
          </p>
        </>
      )}
    </AuthFrame>
  );
}

function Problem(props: { error: Error | null; onRetry: () => void }) {
  const { error, onRetry } = props;

  if (error === null) {
    return (
      <AuthHeading
        title="Open the link from your email again"
        line="This page works only from the link in the invitation."
      />
    );
  }
  if (isApiError(error) && error.status === 410) {
    return <AuthHeading title="This invitation has ended" line="Ask the company for a new one." />;
  }
  if (isApiError(error) && error.kind === "not-found") {
    return (
      <AuthHeading
        title="This link is not valid"
        line="It was used already or replaced. Ask the company for a new one."
      />
    );
  }
  return <ErrorState message={error.message} onRetry={onRetry} />;
}
