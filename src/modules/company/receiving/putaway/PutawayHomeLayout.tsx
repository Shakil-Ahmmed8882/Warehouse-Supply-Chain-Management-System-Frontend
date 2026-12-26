"use client";

import { PackageCheck } from "lucide-react";
import { Suspense, use, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { isExpired } from "./putaway-calc";
import type { TPutawayTask } from "./putaway.types";
import { FindProductDrawer } from "./sections/FindProductDrawer";
import { PutAwayDrawer } from "./sections/PutAwayDrawer";
import { ScanCard, TaskCard } from "./sections/TaskCard";
import { WaitingBanner } from "./sections/WaitingBanner";
import { usePutawayTasks } from "./services/putaway.service.hooks";

type TPutawayHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PutawayHomeLayout(props: TPutawayHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<CardsSkeleton />}>
        <PutawayContent params={params} />
      </Suspense>
    </PageBody>
  );
}

type TOpenTask = { task: TPutawayTask; scannedCode: string; run: number };

function PutawayContent(props: TPutawayHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  // Set by the receipt page: that product comes first.
  const { values } = useListParams(["product"]);
  const query = usePutawayTasks();
  // Kept here so a reload of the list never removes the open drawer.
  const [opened, setOpened] = useState<TOpenTask | null>(null);
  const [isPutting, setPutting] = useState(false);
  const [isFinding, setFinding] = useState(false);
  const base = `/workspace/${companySlug}`;
  const today = todayInDhaka();

  const tasks = (query.data ?? []).toSorted(
    (a, b) => Number(b.product.id === values.product) - Number(a.product.id === values.product),
  );
  const pieces = tasks.reduce((sum, task) => sum + task.onHand, 0);
  const hasManyWarehouses = new Set(tasks.map((task) => task.warehouse.id)).size > 1;
  const error = query.isError && !query.data ? query.error : null;

  let waiting = query.isPending ? <Skeleton className="h-4 w-32" /> : undefined;
  if (query.data) waiting = <span>{formatCount(pieces)} pieces waiting</span>;

  const putAway = (task: TPutawayTask, scannedCode = "") => {
    setOpened((current) => ({ task, scannedCode, run: (current?.run ?? 0) + 1 }));
    setPutting(true);
  };

  return (
    <>
      <PageHeader title="Put on a shelf" description={waiting} />
      {error ? (
        <Panel className="border-0 shadow-card">
          {isApiError(error) && error.kind === "forbidden" ? (
            <AccessDenied backHref={`${base}/dashboard`} />
          ) : (
            <ErrorState error={error} onRetry={() => query.refetch()} />
          )}
        </Panel>
      ) : (
        <CustomSuspense isLoading={query.isPending} fallback={<CardsSkeleton />}>
          <NoResultFoundWrapper
            data={tasks}
            fallback={
              <Panel className="border-0 shadow-card">
                <EmptyState
                  icon={PackageCheck}
                  title="The receiving area is empty."
                  description="Pieces show here when a delivery has been counted."
                  action={
                    <BaseButton variant="secondary" asChild>
                      <Link href={`${base}/receiving`}>See arrivals</Link>
                    </BaseButton>
                  }
                />
              </Panel>
            }
          >
            <>
              <WaitingBanner tasks={tasks} pieces={pieces} today={today} />
              <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {tasks.map((task, index) => (
                  <li key={task.stockBalanceId} className="flex">
                    <TaskCard
                      task={task}
                      isFirst={index === 0}
                      isExpired={isExpired(task, today)}
                      hasManyWarehouses={hasManyWarehouses}
                      onPutAway={() => putAway(task)}
                    />
                  </li>
                ))}
                <li className="flex">
                  <ScanCard onScan={() => setFinding(true)} />
                </li>
              </ul>
            </>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <FindProductDrawer
        isOpen={isFinding}
        onClose={() => setFinding(false)}
        tasks={tasks}
        onFound={(task, code) => {
          setFinding(false);
          putAway(task, code);
        }}
      />
      {opened ? (
        <PutAwayDrawer
          key={opened.run}
          task={opened.task}
          scannedCode={opened.scannedCode}
          isOpen={isPutting}
          onClose={() => setPutting(false)}
          tasks={tasks}
        />
      ) : null}
    </>
  );
}

function CardsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true">
      <Skeleton className="h-52 w-full rounded-md" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((card) => (
          <Skeleton key={card} className="h-96 w-full rounded-md" />
        ))}
      </div>
    </div>
  );
}
