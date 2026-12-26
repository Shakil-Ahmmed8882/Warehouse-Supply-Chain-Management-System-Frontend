import { CompanyMark } from "../../CompanyMark";
import type { TPortalOrder } from "../../portal.types";
import { ReceiptFacts } from "./ReceiptFacts";
import { ReceiptSums } from "./ReceiptSums";
import { ReceiptTable } from "./ReceiptTable";

type TReceiptPaperProps = {
  order: TPortalOrder;
  receipt: TPortalOrder["receipts"][number];
  companyName: string;
  supplierName: string;
};

// The receipt on paper. It is on no screen: only the print and the PDF have it.
export function ReceiptPaper(props: TReceiptPaperProps) {
  const { order, receipt, companyName, supplierName } = props;

  return (
    <article className="hidden flex-col gap-6 print:flex">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-board">Receipt {receipt.grnNumber}</h1>
          <p className="text-body-sm text-muted">Order {order.poNumber}</p>
        </div>
        <div className="flex items-center gap-3">
          <CompanyMark name={companyName} className="size-12" />
          <div>
            <p className="text-title-md">{companyName}</p>
            <p className="text-body-sm text-muted">{order.deliverTo.name}</p>
          </div>
        </div>
      </header>
      <ReceiptFacts order={order} receipt={receipt} supplierName={supplierName} />
      <ReceiptTable items={order.items} />
      <ReceiptSums order={order} companyName={companyName} />
    </article>
  );
}
