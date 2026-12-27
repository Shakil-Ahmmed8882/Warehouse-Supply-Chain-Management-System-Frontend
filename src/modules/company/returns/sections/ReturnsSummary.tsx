import { ProductTile } from "@/components/art/ProductTile";
import type { TQuarantineRow } from "../returns.types";

export function ReturnsSummary({ rows }: { rows: TQuarantineRow[] }) {
  const warehouses = [...new Set(rows.map((row) => row.warehouse.name))];
  const total = rows.reduce((n, row) => n + row.quantity, 0);
  return (
    <section className="overflow-hidden rounded-lg bg-primary text-on-primary">
      <div className="grid items-center gap-4 p-5 lg:grid-cols-[2fr_3fr]">
        <div>
          <p className="font-semibold">In quarantine</p>
          <p className="text-display-xl">
            {total} <span className="text-title-sm">pieces wait for a decision</span>
          </p>
        </div>
        <div className="rounded-md bg-canvas p-3 text-ink">
          {warehouses.length === 0 && (
            <p className="text-body-sm text-muted">No pieces in quarantine</p>
          )}
          {warehouses.map((name) => (
            <div
              key={name}
              className="flex items-end justify-between gap-3 border-b border-hairline-soft py-1"
            >
              <div className="flex flex-wrap gap-1">
                {rows
                  .filter((row) => row.warehouse.name === name)
                  .map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center gap-1"
                      title={`${row.product.name}: ${row.quantity} pieces`}
                    >
                      {Array.from({ length: Math.min(12, row.quantity) }, (_, i) => (
                        <ProductTile key={i} name={row.product.name} className="size-5" />
                      ))}
                      {row.quantity > 12 && (
                        <span className="text-caption">+{row.quantity - 12}</span>
                      )}
                    </div>
                  ))}
              </div>
              <span className="text-caption">{name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="road h-4" />
    </section>
  );
}
