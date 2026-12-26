"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import type { TPlatformPlan } from "../../plans/plans.types";
import { companyStatuses, type TCompany, type TCompanyFilters } from "../companies.types";
import { useCompanies, useCompanyCommand } from "../services/companies.service.hooks";
import { CompanyCards, CompanyCardsSkeleton } from "./CompanyCards";
import { StatusChangeDialog } from "./StatusChangeDialog";

type TCompaniesSectionProps = {
  // Undefined while the plans are not known: the prices are left out.
  plans?: TPlatformPlan[];
};

// The two plans the backend always has, for the filter while there is no plans route.
const defaultPlanOptions = [
  { code: "STARTER", name: "Starter" },
  { code: "BUSINESS", name: "Business" },
];

// Suspended companies have their own list, so suspending one takes it off the first screen.
const defaultStatus = "ACTIVE";

function toFilters(searchParams: URLSearchParams): TCompanyFilters {
  const status = searchParams.get("status");
  return {
    q: searchParams.get("q") ?? "",
    status: status === "all" ? "all" : (companyStatuses.find((s) => s === status) ?? defaultStatus),
    plan: searchParams.get("plan") ?? "all",
  };
}

export function CompaniesSection(props: TCompaniesSectionProps) {
  const { plans } = props;
  const searchParams = useSearchParams();
  const filters = toFilters(searchParams);
  const companiesQuery = useCompanies(filters);
  const command = useCompanyCommand();
  const [asked, setAsked] = useState<TCompany | null>(null);

  const companies = companiesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = companiesQuery.data?.pages.at(-1)?.meta?.total ?? companies.length;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search companies"
            placeholder="Search by company or owner"
            defaultValue={filters.q}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="sm:w-48">
          <Select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) => setUrlParam("status", event.target.value, defaultStatus)}
          >
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
            <option value="all">All statuses</option>
          </Select>
        </div>
        <div className="sm:w-48">
          <Select
            aria-label="Filter by plan"
            value={filters.plan}
            onChange={(event) => setUrlParam("plan", event.target.value, "all")}
          >
            <option value="all">All plans</option>
            <option value="TRIAL">Free trial</option>
            {(plans ?? defaultPlanOptions).map((plan) => (
              <option key={plan.code} value={plan.code}>
                {plan.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {companiesQuery.isError ? (
        <Panel>
          <ErrorState error={companiesQuery.error} onRetry={() => companiesQuery.refetch()} />
        </Panel>
      ) : (
        <CustomSuspense isLoading={companiesQuery.isPending} fallback={<CompanyCardsSkeleton />}>
          <NoResultFoundWrapper
            data={companies}
            fallback={
              <Panel>
                <EmptyState
                  icon={SearchX}
                  title="No companies match your filters"
                  action={
                    <BaseButton variant="secondary" size="sm" onClick={clearUrlParams}>
                      Clear filters
                    </BaseButton>
                  }
                />
              </Panel>
            }
          >
            <CompanyCards companies={companies} plans={plans} onChangeStatus={setAsked} />
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <InfiniteScrollFooter
        shown={companies.length}
        total={total}
        onLoadMore={() => {
          if (!companiesQuery.isFetchingNextPage) void companiesQuery.fetchNextPage();
        }}
      />
      <StatusChangeDialog
        company={asked}
        onCancel={() => setAsked(null)}
        onConfirm={(company) => {
          setAsked(null);
          command.mutate({
            company,
            command: company.status === "SUSPENDED" ? "reactivate" : "suspend",
          });
        }}
      />
    </div>
  );
}
