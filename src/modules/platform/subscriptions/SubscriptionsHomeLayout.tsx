"use client";

import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { CompanyStatusBadge } from "../companies/CompanyStatusBadge";
import { describeSubscription, getPlanName } from "../companies/company-labels";
import type { TCompany } from "../companies/companies.types";
import { useCompanies } from "../companies/services/companies.service.hooks";

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function SubscriptionsHomeLayout() {
  const query = useCompanies({ q: "", status: "all", plan: "all" });
  const companies = query.data?.pages.flatMap((page) => page.data) ?? [];
  const sorted = companies.toSorted((a, b) => a.createdAt.localeCompare(b.createdAt));
  const total = query.data?.pages.at(-1)?.meta?.total ?? companies.length;
  const [now] = useState(Date.now);
  const start = new Date(now);
  start.setUTCDate(1);
  start.setUTCMonth(start.getUTCMonth() - 2);
  start.setUTCHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 6);
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(start);
    date.setUTCMonth(date.getUTCMonth() + index);
    return monthFormat.format(date);
  });
  const position = (date: number) =>
    Math.min(
      100,
      Math.max(0, ((date - start.getTime()) / (end.getTime() - start.getTime())) * 100),
    );
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Subscriptions and trials"
        description="Trial dates from registered companies, with current plan and access status."
      />
      <Panel className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap gap-4 text-body-sm text-muted">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-primary-soft" /> Free trial
          </span>
          <span>Starter / Business: current plan</span>
          <span>Cancelled or suspended: current state</span>
        </div>
        <div className="hidden grid-cols-6 gap-2 text-caption-sm text-muted md:grid md:ml-64">
          {months.map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
        {query.isError ? (
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        ) : (
          <CustomSuspense isLoading={query.isPending} fallback={<Skeleton className="h-72" />}>
            <NoResultFoundWrapper
              data={companies}
              fallback={<EmptyState title="Nobody has a subscription yet" />}
            >
              <ul className="divide-y divide-hairline-soft">
                {sorted.map((company) => (
                  <TimelineRow
                    key={company.id}
                    company={company}
                    position={position}
                    today={position(now)}
                  />
                ))}
              </ul>
            </NoResultFoundWrapper>
          </CustomSuspense>
        )}
        <p className="text-caption-sm text-muted">
          Plan start and end dates are not supplied by the current service. Only known trial dates
          are drawn.
        </p>
        <InfiniteScrollFooter
          shown={companies.length}
          total={total}
          onLoadMore={() => {
            if (!query.isFetchingNextPage) void query.fetchNextPage();
          }}
        />
      </Panel>
    </div>
  );
}

function TimelineRow(props: {
  company: TCompany;
  position: (date: number) => number;
  today: number;
}) {
  const { company, position, today } = props;
  const left = position(new Date(company.createdAt).getTime());
  const right = company.trialEndsAt ? position(new Date(company.trialEndsAt).getTime()) : left;
  return (
    <li className="grid gap-3 py-4 md:grid-cols-[15rem_1fr] md:items-center">
      <div className="flex items-center gap-3">
        <Avatar name={company.name} className="size-10" />
        <div className="min-w-0 flex-1">
          <p className="text-title-sm">{company.name}</p>
          <p className="text-body-sm text-muted">
            {getPlanName(company)} ·{" "}
            {describeSubscription(company) || company.subscriptionStatus.toLowerCase()}
          </p>
          <CompanyStatusBadge status={company.status} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="relative h-9 rounded-md bg-surface-soft">
          <span
            className="absolute inset-y-0 w-px bg-primary"
            style={{ left: `${today}%` }}
            aria-label="Today"
          />
          {right > left ? (
            <span
              className={cn(
                "absolute inset-y-2 rounded-full",
                company.status === "SUSPENDED" ? "bg-hairline" : "bg-primary-soft",
              )}
              style={{ left: `${left}%`, width: `${right - left}%` }}
              aria-label="Trial dates"
            />
          ) : null}
        </div>
        <span className="text-caption-sm text-muted">
          {company.trialEndsAt
            ? `Trial until ${formatDate(company.trialEndsAt)}`
            : "Trial end not available"}
        </span>
      </div>
    </li>
  );
}
