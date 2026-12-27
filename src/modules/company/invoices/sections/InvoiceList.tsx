import { FileText } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { formatWeekday } from "@/lib/formatDate";
import { addMoney, formatMoney } from "@/lib/money";
import type { TInvoiceRow } from "../invoices.types";
import { dhakaDay, plural } from "../money";
type TInvoiceListProps = { base: string; invoices: TInvoiceRow[] };
export function InvoiceList(props: TInvoiceListProps) {
  const { base, invoices } = props;
  const groups = new Map<string, TInvoiceRow[]>();
  for (const invoice of [...invoices].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    const day = dhakaDay(invoice.createdAt);
    groups.set(day, [...(groups.get(day) ?? []), invoice]);
  }
  return (
    <div className="flex flex-col">
      {[...groups].map(([day, rows]) => (
        <section key={day}>
          <div className="flex flex-wrap items-baseline gap-3 border-t border-hairline-soft px-5 py-4">
            <h2 className="text-title-sm font-semibold">{formatWeekday(day)}</h2>
            <p className="text-body-sm text-muted">
              {plural(rows.length, "invoice")},{" "}
              {formatMoney(addMoney("0", ...rows.map((row) => row.totalAmount)))}
            </p>
          </div>
          <ul className="divide-y divide-hairline-soft">
            {rows.map((row) => (
              <li key={row.id}>
                <Link
                  href={`${base}/invoices/${row.id}`}
                  className="grid grid-cols-2 items-center gap-3 px-5 py-5 hover:bg-surface-soft sm:grid-cols-5"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-sm shadow-card">
                      <FileText className="size-6 text-primary-text" />
                    </span>
                    <span>
                      <span className="block font-semibold">{row.invoiceNumber}</span>
                      <span className="text-caption-sm text-muted">{row.salesOrder.soNumber}</span>
                    </span>
                  </span>
                  <span className="min-w-0 font-semibold sm:col-span-2">{row.shopName}</span>
                  <span className="text-body-sm text-muted">
                    {plural(row.lineCount, "product")}
                  </span>
                  <strong className="text-right text-title-md">
                    {formatMoney(row.totalAmount)}
                  </strong>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
export function InvoiceListSkeleton(props: { count?: number }) {
  const { count = 5 } = props;
  return (
    <div className="flex flex-col gap-4 p-5" aria-busy="true" aria-label="Loading invoices">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="h-20 w-full rounded-md" />
      ))}
    </div>
  );
}
