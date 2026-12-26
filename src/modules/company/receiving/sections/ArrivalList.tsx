import { Truck } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { TruckMark } from "@/components/art/TruckMark";
import { SearchField } from "@/components/data-table/SearchField";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatWeekday } from "@/lib/formatDate";
import { packKindOf, toneOf } from "@/lib/packArt";
import { countWord, getArrivalDay, getArrivalPieces } from "../receiving-calc";
import type { TArrival } from "../receiving.types";

// Products drawn beside the truck of one row.
const PACKS_IN_ROW = 4;

type TArrivalListProps = {
  arrivals: TArrival[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  search: string;
  onSearch: (value: string) => void;
  // The row that is open beside the list on a wide screen.
  shownId: string;
  onSelect: (orderId: string) => void;
  today: string;
  homeHref: string;
  className?: string;
};

export function ArrivalList(props: TArrivalListProps) {
  const { arrivals, isLoading, error, onRetry, search, onSearch } = props;
  const { shownId, onSelect, today, homeHref, className } = props;
  const places = new Set(arrivals.map((arrival) => arrival.warehouse.name));
  const place = places.size === 1 ? `${arrivals[0]?.warehouse.name}, ` : "";

  return (
    <Panel className={cn("flex h-fit flex-col border-0 shadow-card", className)}>
      <div className="flex flex-col gap-3 p-4">
        <div>
          <h1 className="text-display-lg font-semibold">Arrivals</h1>
          <p className="text-body-sm text-muted">
            {place}
            {formatWeekday(today)}
          </p>
        </div>
        <SearchField
          value={search}
          onSearch={onSearch}
          placeholder="Supplier or order number"
          className="h-10"
        />
      </div>
      {error ? (
        isApiError(error) && error.kind === "forbidden" ? (
          <AccessDenied backHref={homeHref} />
        ) : (
          <ErrorState error={error} onRetry={onRetry} />
        )
      ) : (
        <CustomSuspense isLoading={isLoading} fallback={<ArrivalListSkeleton />}>
          <NoResultFoundWrapper
            data={arrivals}
            fallback={
              search ? (
                <EmptyState
                  title="No delivery matches"
                  description="Try another supplier name or order number."
                  action={
                    <BaseButton variant="secondary" onClick={() => onSearch("")}>
                      Clear search
                    </BaseButton>
                  }
                />
              ) : (
                <EmptyState
                  icon={Truck}
                  title="No trucks expected."
                  description="An order shows here when the supplier has accepted it."
                />
              )
            }
          >
            <ul className="flex flex-col gap-3 px-4 pb-4">
              {arrivals.map((arrival) => (
                <ArrivalRow
                  key={arrival.purchaseOrder.id}
                  arrival={arrival}
                  today={today}
                  isShown={arrival.purchaseOrder.id === shownId}
                  onSelect={onSelect}
                />
              ))}
            </ul>
            <ListTotals arrivals={arrivals} today={today} />
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Panel>
  );
}

export function ArrivalListSkeleton() {
  return (
    <div className="flex flex-col gap-3 px-4 py-4" aria-busy="true">
      {[0, 1, 2].map((row) => (
        <Skeleton key={row} className="h-28 w-full rounded-md" />
      ))}
    </div>
  );
}

type TArrivalRowProps = {
  arrival: TArrival;
  today: string;
  isShown: boolean;
  onSelect: (orderId: string) => void;
};

function ArrivalRow(props: TArrivalRowProps) {
  const { arrival, today, isShown, onSelect } = props;
  const day = getArrivalDay(arrival, today);

  return (
    <li>
      <button
        type="button"
        aria-current={isShown || undefined}
        onClick={() => onSelect(arrival.purchaseOrder.id)}
        className={cn(
          "flex w-full cursor-pointer flex-col gap-3 rounded-md bg-canvas p-3.5 text-left shadow-card hover:bg-surface-soft",
          isShown && "lg:bg-primary-soft lg:hover:bg-primary-soft",
        )}
      >
        <span className="flex w-full items-start justify-between gap-2">
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-title-sm">{arrival.supplier.name}</span>
            <span className="text-body-sm text-muted">
              {arrival.purchaseOrder.poNumber}, {countWord(getArrivalPieces(arrival), "piece")}
            </span>
          </span>
          {day ? <StatusPill tone={day.tone}>{day.label}</StatusPill> : null}
        </span>
        <span className="flex items-end gap-2" aria-hidden="true">
          <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-20" />
          {arrival.lines.slice(0, PACKS_IN_ROW).map((line) => (
            <PackArt
              key={line.purchaseOrderItemId}
              kind={packKindOf(line.product.name)}
              className={cn("size-7", toneOf(line.product.name).art)}
            />
          ))}
        </span>
      </button>
    </li>
  );
}

function ListTotals(props: { arrivals: TArrival[]; today: string }) {
  const { arrivals, today } = props;
  const isAllToday = arrivals.every(
    (arrival) => arrival.promisedDeliveryDate?.slice(0, 10) === today,
  );
  const pieces = arrivals.reduce((sum, arrival) => sum + getArrivalPieces(arrival), 0);

  return (
    <p className="flex flex-wrap justify-between gap-2 px-5 pb-4 text-caption-sm text-muted">
      <span>
        {countWord(arrivals.length, "truck")} {isAllToday ? "today" : "expected"}
      </span>
      <span className="font-semibold text-ink">{countWord(pieces, "piece")}</span>
    </p>
  );
}
