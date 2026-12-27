"use client";

import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Skeleton } from "@/components/ui/skeleton";
import { CompanyStatusBadge } from "../../companies/CompanyStatusBadge";
import { describeSubscription, getPlanName } from "../../companies/company-labels";
import type { TCompany } from "../../companies/companies.types";
import { CompanyHouse } from "../../companies/sections/CompanyHouse";
import { useCompanies } from "../../companies/services/companies.service.hooks";

export function RecentCompaniesSection() {
  const query = useCompanies({ q: "", status: "all", plan: "all" });
  const companies = query.data?.pages.flatMap((page) => page.data) ?? [];
  const total = query.data?.pages.at(-1)?.meta?.total ?? companies.length;
  return (
    <>
      <Panel className="flex flex-col gap-4 p-5 shadow-card sm:p-6">
        <h2 className="text-display-sm">Companies on StockFlow</h2>
        <CustomSuspense isLoading={query.isPending} fallback={<Skeleton className="h-40" />}>
          <CompanyGrowth companies={companies} complete={companies.length >= total} />
        </CustomSuspense>
      </Panel>
      <Panel className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-display-sm">The company street</h2>
            <p className="text-body-sm text-muted">{total} companies</p>
          </div>
          <BaseButton asChild variant="secondary" size="sm">
            <Link href="/platform/companies">View all</Link>
          </BaseButton>
        </div>
        {query.isError ? (
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        ) : (
          <CustomSuspense isLoading={query.isPending} fallback={<Skeleton className="h-72" />}>
            <NoResultFoundWrapper
              data={companies}
              fallback={
                <EmptyState
                  title="No company yet"
                  description="The first one appears after its owner signs up."
                />
              }
            >
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {companies.map((company) => (
                  <li key={company.id} className="rounded-md p-4 shadow-card">
                    <Link
                      href={`/platform/companies?status=all&q=${encodeURIComponent(company.name)}&company=${encodeURIComponent(company.id)}`}
                      className="flex flex-col gap-3"
                    >
                      <CompanyHouse
                        warehouses={company.warehousesUsed}
                        suspended={company.status === "SUSPENDED"}
                      />
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-title-md">{company.name}</h3>
                          <p className="text-body-sm text-muted">
                            {getPlanName(company)} · {company.warehousesUsed} warehouses
                          </p>
                        </div>
                        <CompanyStatusBadge status={company.status} />
                      </div>
                      <p className="text-body-sm text-muted">
                        {describeSubscription(company) ||
                          `Joined ${new Date(company.createdAt).toLocaleDateString("en-GB")}`}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </NoResultFoundWrapper>
          </CustomSuspense>
        )}
        <InfiniteScrollFooter
          shown={companies.length}
          total={total}
          onLoadMore={() => {
            if (!query.isFetchingNextPage) void query.fetchNextPage();
          }}
        />
      </Panel>
    </>
  );
}

function CompanyGrowth(props: { companies: TCompany[]; complete: boolean }) {
  const { companies, complete } = props;
  const counts = new Map<string, number>();
  for (const company of companies) {
    const month = company.createdAt.slice(0, 7);
    counts.set(month, (counts.get(month) ?? 0) + 1);
  }
  const months = [...counts.keys()].sort();
  let running = 0;
  const series: { month: string; count: number }[] = [];
  for (const month of months) {
    running += counts.get(month) ?? 0;
    series.push({ month, count: running });
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="text-body-sm text-muted">
        {complete ? "Registered companies over time" : "Registered companies in the loaded records"}
      </p>
      {series.length ? (
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 640 180"
            className="h-40 w-full min-w-64"
            role="img"
            aria-label="Cumulative registrations by month"
          >
            {[35, 85, 135].map((y) => (
              <line key={y} x1="30" x2="610" y1={y} y2={y} className="stroke-hairline-soft" />
            ))}
            <polyline
              points={series
                .map(
                  ({ count }, index) =>
                    `${45 + (index * 550) / Math.max(1, series.length - 1)},${135 - (count / Math.max(1, running)) * 105}`,
                )
                .join(" ")}
              fill="none"
              className="stroke-primary"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {series.map(({ month, count }, index) => {
              const x = 45 + (index * 550) / Math.max(1, series.length - 1);
              const y = 135 - (count / Math.max(1, running)) * 105;
              return (
                <g key={month}>
                  <circle cx={x} cy={y} r="5" className="fill-primary" />
                  <text x={x} y={y - 10} textAnchor="middle" className="fill-ink" fontSize="14">
                    {count}
                  </text>
                  <text x={x} y="160" textAnchor="middle" className="fill-muted" fontSize="12">
                    {month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <p className="text-body-sm text-muted">No company registration dates yet.</p>
      )}
    </div>
  );
}
