import { ScanBarcode } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { ProductMark } from "../../sections/ProductMark";
import type { TPutawayTask } from "../putaway.types";
import { Rack, ShelfPack } from "./RackDrawing";
import { ScannerArt } from "./ScannerArt";

// Packs drawn in the line under the count; the rest are written as a number.
const PACKS_DRAWN = 12;

type TTaskCardProps = {
  task: TPutawayTask;
  isFirst: boolean;
  isExpired: boolean;
  hasManyWarehouses: boolean;
  onPutAway: () => void;
};

// One product in the receiving area under the sign of its shelf.
export function TaskCard(props: TTaskCardProps) {
  const { task, isFirst, isExpired, hasManyWarehouses, onPutAway } = props;
  const { name } = task.product;
  const code = task.suggestedShelf?.code;
  const tone = toneOf(name);
  const drawn = Math.min(task.onHand, PACKS_DRAWN);
  const rest = task.onHand - drawn;

  return (
    <Panel className="flex w-full flex-col gap-4 border-0 p-4 shadow-card">
      <div
        className={cn(
          "rounded-sm px-3 py-3 text-center",
          isFirst ? "bg-primary text-on-primary" : "bg-primary-soft text-primary-text",
        )}
      >
        <p className="text-caption">Shelf</p>
        <p className="text-5xl font-semibold break-all">
          {isExpired ? "Expired" : (code ?? "New shelf")}
        </p>
      </div>
      <Rack
        className="mx-auto max-w-72"
        rowClassName="h-12"
        rows={[
          { id: "above" },
          {
            id: "goes",
            code: isExpired ? undefined : code,
            items: isExpired
              ? null
              : Array.from({ length: Math.min(task.onHand, 8) }, (_, pack) => (
                  <ShelfPack key={pack} name={name} isComing />
                )),
          },
        ]}
      />
      <div className="flex items-center gap-3">
        <ProductMark name={name} />
        <div className="flex min-w-0 flex-col">
          <p className="text-title-md break-words">{name}</p>
          <p className="text-body-sm text-muted">
            {task.batch ? `Batch ${task.batch.batchNumber}` : task.product.sku}
            {hasManyWarehouses ? `, ${task.warehouse.name}` : ""}
          </p>
        </div>
      </div>
      <p className="text-body-sm text-muted">
        <strong className="mr-1 text-5xl font-semibold text-ink tabular-nums">
          {formatCount(task.onHand)}
        </strong>{" "}
        pieces
      </p>
      <div className="flex flex-wrap items-center gap-1 border-b border-hairline-soft pb-2">
        {Array.from({ length: drawn }, (_, pack) => (
          <PackArt key={pack} kind={packKindOf(name)} className={cn("size-4", tone.art)} />
        ))}
        <ShowIf condition={rest > 0}>
          <span className="ml-1 text-caption-sm text-muted">+{formatCount(rest)}</span>
        </ShowIf>
      </div>
      <div className="mt-auto flex justify-end border-t border-hairline-soft pt-4">
        <BaseButton variant={isFirst ? "primary" : "secondary"} onClick={onPutAway}>
          Put away
        </BaseButton>
      </div>
    </Panel>
  );
}

export function ScanCard(props: { onScan: () => void }) {
  const { onScan } = props;
  return (
    <Panel className="flex w-full flex-col items-center justify-center gap-4 border-0 p-6 text-center shadow-card">
      <div className="flex h-32 w-56 items-center justify-center rounded-md bg-primary-soft">
        <ScannerArt className="w-44" />
      </div>
      <div>
        <p className="text-fact">Scan a product</p>
        <p className="text-body-sm text-muted">StockFlow shows the shelf for it</p>
      </div>
      <BaseButton variant="secondary" onClick={onScan}>
        <ScanBarcode aria-hidden="true" />
        Scan
      </BaseButton>
    </Panel>
  );
}
