"use client";

import { useEffect } from "react";
import { savePendingInvitation } from "./pending-invitation";
import { InvitationSection } from "./sections/InvitationSection";
import { SupplierInvitation } from "./sections/SupplierInvitation";
import { TeamInvitation } from "./sections/TeamInvitation";
import { useInvitationLookup } from "./services/invitation.service.hooks";
import { useInvitationToken } from "./useInvitationToken";

// One link for two people: a team member (2.7) and a supplier (18.1) get their own page.
export function InvitationHomeLayout() {
  const { token } = useInvitationToken();
  const lookup = useInvitationLookup(token);
  const invitation = lookup.data;
  const invitedEmail = invitation?.invitedEmail;

  // Logging in from another page then comes back here.
  useEffect(() => {
    if (token && invitedEmail) savePendingInvitation(token, invitedEmail);
  }, [token, invitedEmail]);

  if (!token || !invitation) return <InvitationSection />;
  if (invitation.kind === "SUPPLIER") {
    return <SupplierInvitation token={token} invitation={invitation} />;
  }
  return <TeamInvitation token={token} invitation={invitation} />;
}
