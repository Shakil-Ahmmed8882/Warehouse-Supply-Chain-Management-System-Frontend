"use client";

import { Suspense } from "react";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlatformDashboard } from "../dashboard/services/platform-dashboard.service.hooks";
import { usePlatformPlans } from "../plans/services/plans.service.hooks";
import { useHealth } from "../system-health/services/system-health.service.hooks";
import { SystemHealthCard } from "../system-health/SystemHealthCard";
import { CompaniesSection } from "./sections/CompaniesSection";
import { CompaniesSummary } from "./sections/CompaniesSummary";
import { PlanBreakdownCard } from "./sections/PlanBreakdownCard";

export function CompaniesHomeLayout() {
  const dashboardQuery = usePlatformDashboard();
  const plansQuery = usePlatformPlans();
  const healthQuery = useHealth();

  // The backend has no plans or health route yet. The list never waits for them: the prices and the
  // health card appear when their data is there.
  const dashboard = dashboardQuery.data;
  const plans = plansQuery.data;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Companies"
        description="Every company on StockFlow. You manage plans and limits; you never see or change their stock or orders."
      />
      {dashboardQuery.isError ? (
        <ErrorState
          message={dashboardQuery.error.message}
          onRetry={() => dashboardQuery.refetch()}
        />
      ) : !dashboard ? (
        <CompaniesSkeleton />
      ) : (
        <>
          <CompaniesSummary dashboard={dashboard} plans={plans} />
          <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
            <Suspense fallback={<CompaniesSkeleton />}>
              <CompaniesSection plans={plans} />
            </Suspense>
            <div className="flex flex-col gap-6">
              <PlanBreakdownCard plansInUse={dashboard.plansInUse} plans={plans} />
              <ShowIf condition={healthQuery.data !== undefined}>
                <SystemHealthCard checks={healthQuery.data} />
              </ShowIf>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CompaniesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
