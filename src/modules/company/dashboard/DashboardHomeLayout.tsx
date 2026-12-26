"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";
import { PageBody } from "@/components/Panel";
import { SetupChecklistHomeLayout } from "@/modules/company/onboarding/SetupChecklistHomeLayout";
import { useSetupProgress } from "@/modules/company/onboarding/services/setup-progress.service.hooks";
import { getStartSegment } from "@/modules/company/workspace-shell/workspace-nav";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { BoardGround } from "./art/BoardGround";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { CompanyBoard } from "./sections/CompanyBoard";
import { useCompanyDashboard } from "./services/dashboard.service.hooks";

// The start page of owners and managers. An owner who has setup steps left sees the checklist here;
// staff move on to their own start page.
export function DashboardHomeLayout() {
  const router = useRouter();
  const { activeCompany, role, userName } = useWorkspaceSession();
  const setup = useSetupProgress({ isFresh: true });
  // Asked for together with the setup steps, so a finished company does not wait twice.
  const { figures, board } = useCompanyDashboard();
  const base = `/workspace/${activeCompany.slug}`;
  const moveTo = role === "staff" ? `${base}/${getStartSegment(role)}` : null;

  useEffect(() => {
    if (moveTo) router.replace(moveTo);
  }, [moveTo, router]);

  if (role === "owner" && !setup.isLoading && !setup.isFinished)
    return <SetupChecklistHomeLayout />;

  const failed = [figures, board].find((query) => query.isError && !query.data);
  if (failed) {
    return (
      <PageBody>
        <ErrorState
          error={failed.error}
          onRetry={() => {
            void figures.refetch();
            void board.refetch();
          }}
        />
      </PageBody>
    );
  }

  return (
    <PageBody>
      <BoardGround />
      {moveTo || setup.isLoading || !figures.data || !board.data ? (
        <DashboardSkeleton />
      ) : (
        <CompanyBoard
          figures={figures.data}
          board={board.data}
          firstName={userName.split(" ")[0]}
          base={base}
          isUpdating={figures.isPlaceholderData || board.isPlaceholderData}
        />
      )}
    </PageBody>
  );
}
