import { Package } from "lucide-react";
import { ProductTile } from "@/components/art/ProductTile";
import { Link } from "@/components/navigation/Link";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { cn } from "@/lib/cn";
import { formatWholeMoney } from "@/lib/money";
import type { TDashboardBoard } from "../dashboard.types";
import { BoardKey, BoardPanel } from "./BoardPanel";

type TStockByProductProps = {
  rows: TDashboardBoard["stockByProduct"];
  total: string;
  base: string;
  className?: string;
};

// The products that are worth most, each bar as long as its value.
export function StockByProduct(props: TStockByProductProps) {
  const { rows, total, base, className } = props;
  const largest = Math.max(1, ...rows.map((row) => Number(row.value)));

  return (
    <BoardPanel
      title="Stock by product"
      className={className}
      footer={<BoardKey fine="Enough" urgent="Running low" total={total} />}
    >
      <NoResultFoundWrapper
        data={rows}
        icon={Package}
        title="No products yet"
        description="Add your first product to see its stock here."
      >
        <ul className="flex flex-1 flex-col justify-between gap-1 px-3 pb-3">
          {rows.map((row) => (
            <li key={row.product.id}>
              <Link
                href={`${base}/products/${row.product.id}`}
                className="flex items-center gap-3 rounded-sm px-2 py-1.5 hover:bg-surface-soft"
              >
                <ProductTile
                  name={row.product.name}
                  category={row.product.category ?? undefined}
                  className="size-10 rounded-sm"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="flex justify-between gap-3 text-body-sm">
                    <span className="truncate">{row.product.name}</span>
                    <span
                      className={cn(
                        "shrink-0 font-semibold tabular-nums",
                        row.isLow && "text-primary-text",
                      )}
                    >
                      {row.onHand === 0 ? "None left" : formatWholeMoney(row.value)}
                    </span>
                  </span>
                  {row.onHand === 0 ? (
                    <span className="size-2 rounded-full border-2 border-primary" />
                  ) : (
                    <span
                      className={cn("h-2 min-w-2 rounded-xs", row.isLow ? "bg-primary" : "bg-ink")}
                      style={{ width: `${(Number(row.value) / largest) * 100}%` }}
                    />
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </NoResultFoundWrapper>
    </BoardPanel>
  );
}
