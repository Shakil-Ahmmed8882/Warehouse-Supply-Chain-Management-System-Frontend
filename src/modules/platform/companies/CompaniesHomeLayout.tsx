"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlatformPlans } from "../plans/services/plans.service.hooks";
import { CompaniesSection } from "./sections/CompaniesSection";

export function CompaniesHomeLayout() {
  const plans = usePlatformPlans();
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Companies"
        description="Manage each company's plan and access, never its stock or orders."
      />
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <CompaniesSection plans={plans.data} />
      </Suspense>
    </div>
  );
}
