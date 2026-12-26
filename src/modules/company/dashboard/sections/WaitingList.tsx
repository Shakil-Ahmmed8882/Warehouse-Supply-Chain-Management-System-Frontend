import { CircleCheck } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { ProductTile } from "@/components/art/ProductTile";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { todayInDhaka } from "@/lib/formatDate";
import type { TDashboardBoard } from "../dashboard.types";
import { BoardPanel } from "./BoardPanel";

const ReceiveDelivery = dynamic(() =>
  import("@/modules/company/receiving/sections/ReceiveDelivery").then((mod) => mod.ReceiveDelivery),
);

type TWaitingItem = TDashboardBoard["waiting"]["items"][number];

type TWaitingListProps = {
  waiting: TDashboardBoard["waiting"];
  base: string;
  className?: string;
};

// A delivery is counted right here; every other job opens the page where it is done.
const jobs: Record<
  TWaitingItem["kind"],
  {
    action: string;
    title: (item: TWaitingItem) => string;
    note: (item: TWaitingItem, today: string) => string;
    segment: (id: string) => string;
  }
> = {
  APPROVE_PURCHASE: {
    action: "Approve",
    title: (item) => `Approve ${item.number}`,
    note: (item) => item.party,
    segment: (id) => `purchase-orders/${id}`,
  },
  CONFIRM_SALE: {
    action: "Confirm",
    title: (item) => `Confirm ${item.number}`,
    note: (item) => item.party,
    segment: (id) => `sales-orders/${id}`,
  },
  RECEIVE_GOODS: {
    action: "Receive",
    title: (item) => `Receive ${item.number}`,
    note: (item, today) =>
      item.dueDate && item.dueDate < today ? `${item.party}, late` : item.party,
    segment: (id) => `receiving?order=${id}`,
  },
  SUPPLIER_ANSWER: {
    action: "Open",
    title: (item) => `Call ${item.party}`,
    note: (item) => `No answer to ${item.number}`,
    segment: (id) => `purchase-orders/${id}`,
  },
};

export function WaitingList(props: TWaitingListProps) {
  const { waiting, base, className } = props;
  const today = todayInDhaka();
  const hiddenCount = waiting.total - waiting.items.length;
  const [receivingId, setReceivingId] = useState<string | null>(null);
  const closeReceiving = useCallback(() => setReceivingId(null), []);

  return (
    <>
      <BoardPanel
        title="Waiting for you"
        count={waiting.total}
        isCountUrgent
        className={className}
        footer={hiddenCount > 0 ? `${hiddenCount} more come after these` : undefined}
      >
        <NoResultFoundWrapper
          data={waiting.items}
          icon={CircleCheck}
          title="Nothing waits for you"
          description="Orders to approve, confirm or receive show here."
        >
          <ul className="flex flex-1 flex-col px-5">
            {waiting.items.map((item, index) => {
              const job = jobs[item.kind];
              return (
                <li
                  key={`${item.kind}-${item.id}`}
                  className="flex min-h-18 flex-1 items-center gap-3 border-t border-hairline-soft py-2"
                >
                  <ProductTile
                    name={item.product?.name ?? item.number}
                    category={item.product?.category ?? undefined}
                    className="size-12"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-title-md">{job.title(item)}</p>
                    <p className="truncate text-caption-sm text-muted">{job.note(item, today)}</p>
                  </div>
                  {item.kind === "RECEIVE_GOODS" ? (
                    <BaseButton
                      size="sm"
                      variant={index === 0 ? "primary" : "secondary"}
                      aria-label={`${job.action} ${item.number}`}
                      onClick={() => setReceivingId(item.id)}
                    >
                      {job.action}
                    </BaseButton>
                  ) : (
                    <BaseButton asChild size="sm" variant={index === 0 ? "primary" : "secondary"}>
                      <Link
                        href={`${base}/${job.segment(item.id)}`}
                        aria-label={`${job.action} ${item.number}`}
                      >
                        {job.action}
                      </Link>
                    </BaseButton>
                  )}
                </li>
              );
            })}
          </ul>
        </NoResultFoundWrapper>
      </BoardPanel>
      {/* Outside the panel: the list reloads after a save and must not take the window with it. */}
      {receivingId ? (
        <ReceiveDelivery orderId={receivingId} base={base} onClose={closeReceiving} />
      ) : null}
    </>
  );
}
