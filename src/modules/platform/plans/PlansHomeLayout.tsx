"use client";

import { Clock } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { isMissingRoute } from "@/lib/apiError";
import { PlansSection } from "./sections/PlansSection";
import { usePlatformPlans, usePlatformSettings } from "./services/plans.service.hooks";

export function PlansHomeLayout() {
  const plansQuery = usePlatformPlans();
  const settingsQuery = usePlatformSettings();
  const error = plansQuery.error ?? settingsQuery.error;
  const plans = plansQuery.data;
  const settings = settingsQuery.data;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Plans"
        description="The prices and limits every company sees on the landing page and in its settings."
      />
      {isMissingRoute(error) ? (
        <Panel>
          <EmptyState
            icon={Clock}
            title="Plans are not available yet"
            description="Prices and limits will show here once the server supports them."
          />
        </Panel>
      ) : error ? (
        <ErrorState
          message={error.message}
          onRetry={() => {
            void plansQuery.refetch();
            void settingsQuery.refetch();
          }}
        />
      ) : !plans || !settings ? (
        <div className="flex flex-col gap-4" aria-hidden="true">
          <Skeleton className="h-60 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      ) : (
        <PlansSection plans={plans} settings={settings} />
      )}
    </div>
  );
}
