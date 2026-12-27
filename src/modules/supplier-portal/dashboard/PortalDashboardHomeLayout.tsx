"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PackArt } from "@/components/art/PackArt";
import { TruckMark } from "@/components/art/TruckMark";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { usePortalCompany } from "../portal-company";
import { formatLongDay, outstandingOf, piecesOf, portalPill } from "../portal-orders";
import type { TPortalOrder } from "../portal.types";
import { usePortalDashboard, usePortalOrderGroup } from "../services/portal.service.hooks";
import {
  PortalAnswerModal,
  type TPortalAnswerChoice,
} from "../purchase-orders/sections/PortalAnswerModal";

const openStatuses = ["APPROVED", "ACCEPTED", "PARTLY_RECEIVED"] as const;
const DISPLAY_LIMIT = 12;

export function PortalDashboardHomeLayout() {
  const { me, company } = usePortalCompany();
  const dashboard = usePortalDashboard();
  const groups = usePortalOrderGroup(openStatuses, "");
  const pending = groups.some((group) => group.isPending);
  const error = groups.find((group) => group.error)?.error ?? dashboard.error;
  const orders = groups.flatMap((group) => group.data?.data ?? []);
  const total = groups.reduce((sum, group) => sum + (group.data?.meta?.total ?? 0), 0);
  const [selection, setSelection] = useState<{
    order: TPortalOrder;
    choice: TPortalAnswerChoice;
  } | null>(null);
  const counts = dashboard.data;
  const dayOf = (order: TPortalOrder) =>
    order.status === "APPROVED" ? order.requestedDeliveryDate : order.promisedDeliveryDate;
  const shown = [...orders]
    .sort((a, b) => (dayOf(a) ?? "9999").localeCompare(dayOf(b) ?? "9999"))
    .slice(0, DISPLAY_LIMIT);
  if (isApiError(error) && error.kind === "forbidden")
    return (
      <PageBody>
        <Panel>
          <AccessDenied backHref="/portal/purchase-orders" />
        </Panel>
      </PageBody>
    );
  return (
    <PageBody>
      <Panel className="px-5 py-4">
        <h1 className="text-display-md">
          {greeting()}, {me.user.name.split(" ")[0]}
        </h1>
        <p className="text-body-sm text-muted">
          {company.name}, {formatWeekday(todayInDhaka())}
        </p>
      </Panel>
      {error ? (
        <Panel>
          <ErrorState
            error={error}
            onRetry={() => {
              dashboard.refetch();
              groups.forEach((group) => group.refetch());
            }}
          />
        </Panel>
      ) : !counts || pending ? (
        <Skeleton className="h-72" />
      ) : (
        <>
          <Panel className="overflow-hidden">
            <div className="bg-primary text-on-primary">
              <div className="flex items-end justify-between gap-3 p-6 sm:p-8">
                <div>
                  <p className="font-semibold">{company.name} owes you</p>
                  <p className="flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-semibold sm:text-5xl">
                      {formatMoney(counts.due)}
                    </span>
                    <span>for the good pieces they took</span>
                  </p>
                </div>
                <TruckMark
                  first="fill-canvas"
                  second="fill-ink"
                  wheel="stroke-ink"
                  className="hidden w-44 md:block"
                />
              </div>
              <div className="road h-4" />
            </div>
            <div className="grid divide-y divide-hairline-soft sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {[
                { label: "Waits for your answer", count: counts.newOrders, filter: "answer" },
                { label: "You promised", count: counts.acceptedOrders, filter: "accepted" },
              ].map((stat) => (
                <Link
                  key={stat.filter}
                  href={`/portal/purchase-orders?show=${stat.filter}`}
                  className="flex items-center justify-between p-6 hover:bg-surface-soft"
                >
                  <div>
                    <p className="text-body-sm text-muted">{stat.label}</p>
                    <p className="text-title-lg font-semibold">
                      {formatCount(stat.count)} {stat.count === 1 ? "order" : "orders"}
                    </p>
                  </div>
                  <ChevronRight className="size-4 text-muted" />
                </Link>
              ))}
            </div>
          </Panel>
          <Panel className="flex flex-col gap-4 p-5">
            <div>
              <h2 className="text-display-md">Your days with {company.name}</h2>
              <p className="text-body-sm text-muted">{total} orders are open</p>
            </div>
            {shown.length === 0 ? (
              <EmptyState
                title="Nothing is open"
                description="New orders from the company will appear here."
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {shown.map((order) => {
                  const asking = order.status === "APPROVED";
                  const pill = portalPill(order);
                  const day = dayOf(order);
                  return (
                    <div key={order.id} className="flex min-w-0 flex-col gap-3">
                      <div className="relative flex items-center gap-2 pt-3">
                        <span
                          className={cn(
                            "size-4 rounded-full",
                            asking ? "bg-primary-soft" : "bg-primary",
                          )}
                        />
                        <div className="h-1 flex-1 rounded-full bg-hairline-soft" />
                      </div>
                      <p className="text-title-sm font-semibold">
                        {day ? formatLongDay(day) : "No date yet"}{" "}
                        <span className="text-caption-sm font-normal text-muted">
                          {asking ? "They want it" : "You promised"}
                        </span>
                      </p>
                      <article
                        className={cn(
                          "flex flex-1 flex-col gap-4 rounded-md p-4 shadow-card",
                          asking ? "bg-primary-soft" : "bg-canvas",
                        )}
                      >
                        <header className="flex items-center justify-between gap-2">
                          <h3 className="text-title-md">{order.poNumber}</h3>
                          <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
                        </header>
                        <p className="font-semibold">
                          {asking
                            ? `Can you bring ${formatCount(piecesOf(order))} pieces?`
                            : `Bring ${formatCount(outstandingOf(order))} pieces`}
                        </p>
                        <div className="min-h-36 flex-1 space-y-3">
                          {order.items.map((line) => {
                            const quantity = asking
                              ? line.quantityOrdered
                              : line.quantityOutstanding;
                            if (!quantity) return null;
                            const tone = toneOf(line.product.name);
                            const count = Math.min(quantity, 24);
                            return (
                              <div key={line.id}>
                                <div
                                  className="flex flex-wrap items-center gap-1"
                                  aria-hidden="true"
                                >
                                  {Array.from({ length: count }, (_, i) => (
                                    <PackArt
                                      key={i}
                                      kind={packKindOf(line.product.name)}
                                      className={cn("size-5", tone.art)}
                                    />
                                  ))}
                                  {quantity > count ? (
                                    <span className="text-caption-sm text-muted">
                                      +{formatCount(quantity - count)}
                                    </span>
                                  ) : null}
                                </div>
                                <p className="text-caption-sm text-muted">
                                  {formatCount(quantity)} {line.product.name}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                        <footer className="flex flex-wrap items-end justify-between gap-3">
                          <div>
                            <p className="text-caption-sm text-muted">Order amount</p>
                            <p className="text-title-md">{formatMoney(order.totalAmount)}</p>
                          </div>
                          {asking ? (
                            <div className="flex gap-2">
                              <BaseButton
                                variant="secondary"
                                onClick={() => setSelection({ order, choice: "no" })}
                              >
                                Say no
                              </BaseButton>
                              <BaseButton onClick={() => setSelection({ order, choice: "yes" })}>
                                Say yes
                              </BaseButton>
                            </div>
                          ) : (
                            <BaseButton variant="secondary" asChild>
                              <Link href={`/portal/purchase-orders/${order.id}`}>Open</Link>
                            </BaseButton>
                          )}
                        </footer>
                      </article>
                    </div>
                  );
                })}
              </div>
            )}
            {total > shown.length ? (
              <BaseButton variant="secondary" asChild className="self-end">
                <Link href="/portal/purchase-orders">See all orders</Link>
              </BaseButton>
            ) : null}
          </Panel>
        </>
      )}
      {selection ? (
        <PortalAnswerModal
          order={selection.order}
          choice={selection.choice}
          companyName={company.name}
          onClose={() => setSelection(null)}
        />
      ) : null}
    </PageBody>
  );
}
function greeting() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Dhaka",
    }).format(new Date()),
  );
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}
