import { Check } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { formatCount } from "@/lib/formatNumber";
import { ProductMark } from "../../sections/ProductMark";
import type { TShelfPlace } from "../putaway-calc";
import type { TPutawayResult, TPutawayTask } from "../putaway.types";
import { PinkBanner } from "./PinkBanner";
import { RackDrawing } from "./RackDrawing";

export type TSavedPutaway = {
  result: TPutawayResult;
  // The shelf with the new pieces already on it.
  place: TShelfPlace;
  isHome: boolean;
};

type TSavedViewProps = { saved: TSavedPutaway; task: TPutawayTask; tasks: TPutawayTask[] };

// The panel after a save: what went on the shelf and what still waits.
export function SavedView(props: TSavedViewProps) {
  const { saved, task, tasks } = props;
  const { result, place, isHome } = saved;
  // The list may not be read again yet, so the saved row takes its count from the answer.
  const others = tasks.filter((row) => row.stockBalanceId !== task.stockBalanceId);
  const waiting =
    result.stillWaiting > 0 ? [{ ...task, onHand: result.stillWaiting }, ...others] : others;

  return (
    <>
      <PinkBanner>
        <div className="pb-6">
          <p className="text-title-sm">Put on {result.toShelf.code}</p>
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-5xl font-semibold tabular-nums">
              {formatCount(result.quantity)}
            </span>
            <span className="text-title-md">pieces</span>
          </p>
        </div>
        <div className="w-64 max-w-full shrink-0 rounded-t-sm bg-canvas px-3 pt-2 max-sm:hidden">
          <RackDrawing place={place} productName={task.product.name} isHome={isHome} isSaved />
        </div>
      </PinkBanner>
      <Drawer.Body className="gap-3 py-4">
        <div role="status" className="flex items-center gap-4 rounded-md p-5 shadow-card">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-success text-canvas">
            <Check className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-fact">
              {formatCount(result.quantity)} pieces are on {result.toShelf.code}
            </p>
            <p className="text-body-sm text-muted">Shops can buy them now.</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-md p-5 shadow-card">
          <p className="text-title-md">
            {waiting.length > 0 ? "Still in the receiving area" : "The receiving area is empty."}
          </p>
          <ShowIf condition={waiting.length > 0}>
            <ul className="flex flex-col gap-4">
              {waiting.map((row) => (
                <li key={row.stockBalanceId} className="flex items-center gap-3">
                  <ProductMark name={row.product.name} />
                  <div className="min-w-0 flex-1">
                    <p className="text-title-sm break-words">{row.product.name}</p>
                    <p className="text-body-sm text-muted">
                      {row.batch ? `Batch ${row.batch.batchNumber}` : row.product.sku}
                      {row.suggestedShelf ? `, shelf ${row.suggestedShelf.code}` : ""}
                    </p>
                  </div>
                  <p className="text-body-sm text-muted">
                    <strong className="text-fact text-ink tabular-nums">
                      {formatCount(row.onHand)}
                    </strong>{" "}
                    pieces
                  </p>
                </li>
              ))}
            </ul>
          </ShowIf>
        </div>
      </Drawer.Body>
    </>
  );
}
