"use client";

import { Clock } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { isMissingRoute } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { setUrlParam } from "@/lib/urlFilters";
import { cn } from "@/lib/cn";
import { reportStatusLabels, reportStatusVariants } from "../report-status";
import { reportStatuses, type TReportFilters, type TProblemReport } from "../problem-reports.types";
import { useReports } from "../services/problem-reports.service.hooks";
import { ReportAnswer } from "./ReportConversation";
import { ReportPicture } from "./ReportPicture";

function toFilters(searchParams: URLSearchParams): TReportFilters {
  const status = searchParams.get("status");
  return { status: reportStatuses.find((item) => item === status) ?? "all" };
}

export function ReportsSection() {
  const searchParams = useSearchParams();
  const [now] = useState(Date.now);
  const filters = toFilters(searchParams);
  const query = useReports(filters);
  const reports = query.data?.pages.flatMap((page) => page.data) ?? [];
  const total = query.data?.pages.at(-1)?.meta?.total ?? reports.length;
  const waiting = reports
    .filter((report) => report.status === "OPEN")
    .toSorted((a, b) => a.createdAt.localeCompare(b.createdAt));
  const oldest = waiting[0];
  const remaining = reports.filter((report) => report.id !== oldest?.id);
  const otherOpen = remaining.filter((report) => report.status === "OPEN");
  const answered = remaining.filter((report) => report.status !== "OPEN");

  const days = oldest
    ? Math.max(0, Math.floor((now - new Date(oldest.createdAt).getTime()) / 86400000))
    : 0;
  if (isMissingRoute(query.error))
    return (
      <Panel>
        <EmptyState
          icon={Clock}
          title="Problem reports are not available yet"
          description="Reports from companies will show here once the server supports them."
        />
      </Panel>
    );
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <Panel className="flex flex-wrap gap-2 p-4">
        {(["all", ...reportStatuses] as const).map((status) => (
          <BaseButton
            key={status}
            size="sm"
            variant="secondary"
            className={cn(
              filters.status === status && "border-primary-soft bg-primary-soft text-primary-text",
            )}
            onClick={() => setUrlParam("status", status, "all")}
          >
            {status === "all" ? "All" : reportStatusLabels[status]}
          </BaseButton>
        ))}
      </Panel>
      {query.isError ? (
        <Panel>
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        </Panel>
      ) : (
        <CustomSuspense isLoading={query.isPending} fallback={<Skeleton className="h-96" />}>
          <NoResultFoundWrapper
            data={reports}
            fallback={
              <Panel>
                <EmptyState title="No problems reported. Good." />
              </Panel>
            }
          >
            {oldest ? (
              <Panel className="flex flex-col gap-5 p-5 sm:p-6">
                <div className="rounded-md bg-primary-soft p-4 text-primary-text">
                  <h2 className="text-display-lg font-semibold">
                    {waiting.length === 1
                      ? "One problem waits for you"
                      : `${waiting.length} open problems in this list`}
                  </h2>
                  <p className="text-body-sm">
                    Oldest loaded report:{" "}
                    {days === 0
                      ? "sent today"
                      : `has waited ${days} ${days === 1 ? "day" : "days"}`}
                  </p>
                </div>
                <div className="grid gap-5 lg:grid-cols-2">
                  <ReportPicture report={oldest} />
                  <div className="flex flex-col gap-3">
                    <Badge className="w-fit" variant={reportStatusVariants[oldest.status]}>
                      {reportStatusLabels[oldest.status]}
                    </Badge>
                    <h3 className="text-display-sm">
                      <Link href={`/platform/problem-reports/${oldest.id}`}>{oldest.subject}</Link>
                    </h3>
                    <p className="text-body-sm text-muted">
                      {oldest.reportedBy.name} · {oldest.company.name} ·{" "}
                      {formatDate(oldest.createdAt)} · {oldest.pagePath}
                    </p>
                    {oldest.message ? <p>{oldest.message}</p> : null}
                    <ReportAnswer report={oldest} />
                  </div>
                </div>
              </Panel>
            ) : null}
            {otherOpen.length ? (
              <Panel className="flex flex-col gap-4 p-5">
                <h2 className="text-display-sm">Other open reports</h2>
                <ul className="grid gap-4 md:grid-cols-2">
                  {otherOpen.map((report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </ul>
              </Panel>
            ) : null}
            {answered.length ? (
              <Panel className="flex flex-col gap-4 p-5">
                <h2 className="text-display-sm">Already answered or in progress</h2>
                <ul className="grid gap-4 md:grid-cols-2">
                  {answered.map((report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </ul>
              </Panel>
            ) : null}
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <ShowIf condition={reports.length < total}>
        <Panel className="p-3">
          <InfiniteScrollFooter
            shown={reports.length}
            total={total}
            onLoadMore={() => {
              if (!query.isFetchingNextPage) void query.fetchNextPage();
            }}
          />
        </Panel>
      </ShowIf>
    </div>
  );
}

function ReportCard(props: { report: TProblemReport }) {
  const { report } = props;
  const last = report.replies.at(-1);
  return (
    <li className="rounded-md p-4 shadow-card">
      <Link href={`/platform/problem-reports/${report.id}`} className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-title-md">{report.subject}</h3>
          <Badge variant={reportStatusVariants[report.status]}>
            {reportStatusLabels[report.status]}
          </Badge>
        </div>
        <p className="text-body-sm text-muted">
          {report.reportedBy.name} · {report.company.name} · {formatDate(report.createdAt)}
        </p>
        {last ? (
          <p className="line-clamp-2 rounded-sm bg-surface-soft p-3 text-body-sm">{last.body}</p>
        ) : null}
      </Link>
    </li>
  );
}
