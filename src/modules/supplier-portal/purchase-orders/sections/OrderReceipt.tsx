import { Printer } from "lucide-react";
import { useState } from "react";
import { DeliveryBanner } from "@/components/art/DeliveryBanner";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { goodOf, outstandingOf, piecesOf } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { ReceiptFacts } from "./ReceiptFacts";
import { ReceiptPaper } from "./ReceiptPaper";
import { ReceiptSums } from "./ReceiptSums";
import { ReceivedProduct } from "./ReceivedProduct";

// Packs drawn in the crate on the banner.
const CRATE_SLOTS = 10;

type TOrderReceiptProps = {
  order: TPortalOrder;
  companyName: string;
  supplierName: string;
};

// What arrived (18.5). The screen draws it; printing puts only the paper out.
export function OrderReceipt(props: TOrderReceiptProps) {
  const { order, companyName, supplierName } = props;
  const { receipts, poNumber, deliverTo, items } = order;
  const [chosen, setChosen] = useState("");
  // The newest delivery unless another tab is chosen.
  const receipt = receipts.find((item) => item.grnNumber === chosen) ?? receipts.at(-1);
  if (!receipt) return null;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <article className="overflow-hidden rounded-md bg-canvas shadow-card print:hidden">
        <header className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h1 className="text-board">Receipt {receipt.grnNumber}</h1>
            <p className="text-body-sm break-words text-muted">
              Order {poNumber} from {companyName}, {deliverTo.name}
            </p>
          </div>
          <ShowIf condition={receipts.length > 1}>
            <DeliveryTabs receipts={receipts} value={receipt.grnNumber} onChange={setChosen} />
          </ShowIf>
        </header>

        <DeliveryBanner
          label={`Good pieces ${companyName} took`}
          figure={goodOf(order)}
          total={piecesOf(order)}
          crate={crateOf(order)}
        />

        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className={cn("grid gap-4", items.length > 1 && "md:grid-cols-2")}>
            {items.map((line) => (
              <ReceivedProduct key={line.id} line={line} />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <section className="flex min-w-0 flex-col justify-between gap-4 rounded-md p-4 shadow-card">
              <h2 className="text-title-md">Money</h2>
              <ReceiptSums order={order} companyName={companyName} />
            </section>
            <section className="flex min-w-0 flex-col justify-between gap-4 rounded-md p-4 shadow-card">
              <OpenPieces order={order} companyName={companyName} />
              <ReceiptFacts order={order} receipt={receipt} supplierName={supplierName} />
            </section>
          </div>
        </div>

        <footer className="flex flex-col gap-3 px-4 pb-5 sm:flex-row sm:justify-end sm:px-6">
          <Button asChild variant="secondary">
            <Link href="/portal/purchase-orders">All purchase orders</Link>
          </Button>
          <BaseButton onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            Print or save as PDF
          </BaseButton>
        </footer>
      </article>

      <ReceiptPaper
        order={order}
        receipt={receipt}
        companyName={companyName}
        supplierName={supplierName}
      />
    </div>
  );
}

type TDeliveryTabsProps = {
  receipts: TPortalOrder["receipts"];
  value: string;
  onChange: (grnNumber: string) => void;
};

function DeliveryTabs(props: TDeliveryTabsProps) {
  const { receipts, value, onChange } = props;

  return (
    <div role="group" aria-label="Deliveries" className="flex flex-wrap items-center gap-1">
      <span aria-hidden="true" className="mr-2 text-caption-sm text-muted">
        Deliveries
      </span>
      {receipts.map(({ grnNumber }) => (
        <button
          key={grnNumber}
          type="button"
          aria-pressed={grnNumber === value}
          onClick={() => onChange(grnNumber)}
          className={cn(
            "h-10 cursor-pointer rounded-full px-4 text-body-sm font-medium",
            grnNumber === value ? "bg-primary-soft text-ink" : "text-muted hover:text-ink",
          )}
        >
          {grnNumber}
        </button>
      ))}
    </div>
  );
}

// What is left of the order after this count. Pink only while the supplier still has to bring some.
function OpenPieces(props: { order: TPortalOrder; companyName: string }) {
  const { order, companyName } = props;
  const good = formatCount(goodOf(order));
  const open = formatCount(outstandingOf(order));
  const isOpen = order.status === "PARTLY_RECEIVED";

  let title = "Everything arrived";
  let text = `${companyName} took all ${good} pieces.`;
  if (isOpen) {
    title = `${open} ${outstandingOf(order) === 1 ? "is" : "are"} still open`;
    text = `Bring ${open} new ones, or ${companyName} closes the order with ${good}.`;
  } else if (order.status === "CLOSED") {
    title = "The order is closed";
    text = `${companyName} took ${good} of ${formatCount(piecesOf(order))}. Nothing more is expected.`;
  }

  return (
    <div>
      <h2 className={cn("text-title-md", isOpen && "text-primary-text")}>{title}</h2>
      <p className="mt-1 text-body-sm text-muted">{text}</p>
    </div>
  );
}

// The good products in turn, then a cross for each broken piece (half the crate at most).
function crateOf(order: TPortalOrder) {
  const broken = order.items
    .flatMap((line) =>
      Array.from({ length: Math.min(line.quantityDamaged, CRATE_SLOTS / 2) }, () => ({
        name: line.product.name,
        isDamaged: true,
      })),
    )
    .slice(0, CRATE_SLOTS / 2);
  const good = order.items.filter((line) => line.quantityGood > 0);
  const slots = Math.min(CRATE_SLOTS - broken.length, goodOf(order));
  const packs = Array.from({ length: slots }, (_, position) => ({
    name: good[Math.floor((position * good.length) / slots)].product.name,
  }));
  return [...packs, ...broken];
}
