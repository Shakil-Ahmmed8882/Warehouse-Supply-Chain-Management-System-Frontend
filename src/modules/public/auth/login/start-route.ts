import { getHomeRoute, safeNextPath } from "@/modules/shared/session/home-route";
import type { TMe } from "@/types/session/me.types";
import { pendingInvitationPath } from "../invitation/pending-invitation";

// The first page after logging in. `next` is the page an ended session was on and `for` is who was
// signed in there. Anyone else starts on the home page of their own role.
export function getStartRoute(me: TMe, search: Pick<URLSearchParams, "get">): string {
  const next = safeNextPath(search.get("next"));
  const lastUser = search.get("for");
  if (next && (!lastUser || lastUser === me.user.id) && canOpen(me, next)) return next;
  return pendingInvitationPath(me.user.email) ?? getHomeRoute(me);
}

// Only the area is checked here; the page itself still answers for the role.
function canOpen(me: TMe, path: string): boolean {
  const [, area, slug] = path.split(/[/?#]/);
  if (area === "platform") return me.user.isPlatformAdmin;
  if (area === "portal") return me.supplierCompanies.length > 0;
  if (area === "workspace") return me.memberships.some((item) => item.company.slug === slug);
  return true;
}
