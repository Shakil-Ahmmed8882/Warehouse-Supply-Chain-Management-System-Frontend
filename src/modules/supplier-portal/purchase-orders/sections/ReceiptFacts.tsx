import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatLongDay } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";

type TReceiptFactsProps = {
  order: TPortalOrder;
  // The delivery that is shown.
  receipt: TPortalOrder["receipts"][number];
  supplierName: string;
};

// Who brought it and when, on the screen and on the paper.
export function ReceiptFacts(props: TReceiptFactsProps) {
  const { order, receipt, supplierName } = props;
  const { receipts, promisedDeliveryDate } = order;

  return (
    <div className="flex flex-col gap-3">
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Fact label="From" value={supplierName} />
        <Fact
          label="Promised"
          value={promisedDeliveryDate ? formatLongDay(promisedDeliveryDate) : "No day"}
        />
        <Fact label="Arrived" value={formatMoment(receipt.receivedAt)} />
      </dl>
      <ShowIf condition={receipts.length > 1}>
        <p className="text-caption-sm text-muted" aria-live="polite">
          This delivery: {formatCount(receipt.quantityGood)} good,{" "}
          {formatCount(receipt.quantityDamaged)} broken. The cards and the sum count all{" "}
          {receipts.length} deliveries.
        </p>
      </ShowIf>
    </div>
  );
}

function Fact(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="min-w-0">
      <dt className="text-caption-sm text-muted">{label}</dt>
      <dd className="text-body-sm font-semibold break-words">{value}</dd>
    </div>
  );
}
