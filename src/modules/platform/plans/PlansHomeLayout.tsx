"use client";

import { Clock } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { isMissingRoute } from "@/lib/apiError";
import { PlansSection } from "./sections/PlansSection";
import { usePlatformPlans } from "./services/plans.service.hooks";

export function PlansHomeLayout() {
  const plans = usePlatformPlans();
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Plans" description="Compare prices and limits side by side." />
      {isMissingRoute(plans.error) ? (
        <Panel>
          <EmptyState
            icon={Clock}
            title="Plans are not available yet"
            description="Prices and limits will show here once the server supports them."
          />
        </Panel>
      ) : plans.isError ? (
        <ErrorState error={plans.error} onRetry={() => plans.refetch()} />
      ) : !plans.data ? (
        <Skeleton className="h-96" />
      ) : (
        <PlansSection plans={plans.data} />
      )}
    </div>
  );
}
