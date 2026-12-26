import { Store } from "lucide-react";
import { ProductTile } from "@/components/art/ProductTile";
import { ShopArt } from "@/components/art/ShopArt";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatWholeMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import type { TDashboardBoard } from "../dashboard.types";
import { BoardPanel } from "./BoardPanel";

type TShopOrder = TDashboardBoard["openShopOrders"]["items"][number];

type TShopOrdersProps = {
  orders: TDashboardBoard["openShopOrders"];
  base: string;
  className?: string;
};

// What happens next to an order, and how many of the five steps are done.
const progress: Record<TShopOrder["status"], { label: string; step: number }> = {
  PENDING: { label: "To confirm", step: 1 },
  CONFIRMED: { label: "To pick", step: 1 },
  PICKING: { label: "Being picked", step: 2 },
  PACKED: { label: "Packed", step: 3 },
  OUT_FOR_DELIVERY: { label: "On the road", step: 4 },
};
const steps = [1, 2, 3, 4, 5];

// The newest orders that have not reached their shop. On a narrow board only the shop and the
// progress stay.
export function ShopOrders(props: TShopOrdersProps) {
  const { orders, base, className } = props;

  return (
    <BoardPanel
      title="Shop orders"
      count={orders.total}
      className={className}
      aside={
        <Link
          href={`${base}/sales-orders`}
          className="text-body-sm font-semibold underline underline-offset-4"
        >
          See all
        </Link>
      }
    >
      <NoResultFoundWrapper
        data={orders.items}
        icon={Store}
        title="No open shop orders"
        description="A new order shows here until it reaches the shop."
      >
        <table className="w-full flex-1 text-body-sm">
          <thead className="text-left text-caption-sm text-muted">
            <tr className="h-10 border-y border-hairline-soft">
              <th className="pl-5 font-medium">Shop</th>
              <th className="px-3 font-medium @max-3xl:hidden">Products</th>
              <th className="px-3 text-right font-medium @max-3xl:hidden">Pieces</th>
              <th className="px-3 text-right font-medium @max-md:hidden">Amount</th>
              <th className="w-px pr-5 pl-3 font-medium whitespace-nowrap @3xl:pl-6">Progress</th>
            </tr>
          </thead>
          <tbody>
            {orders.items.map((order) => (
              <OrderRow key={order.id} order={order} href={`${base}/sales-orders/${order.id}`} />
            ))}
          </tbody>
        </table>
      </NoResultFoundWrapper>
    </BoardPanel>
  );
}

function OrderRow(props: { order: TShopOrder; href: string }) {
  const { order, href } = props;
  const { shop } = order;
  const { label, step } = progress[order.status];
  const isWaiting = order.status === "PENDING";
  const moreProducts = order.lineCount - order.products.length;

  return (
    <tr className="relative h-16.5 not-first:border-t not-first:border-hairline-soft hover:bg-surface-soft">
      <td className="w-full max-w-0 py-2 pl-5 @3xl:w-auto @3xl:max-w-60">
        <div className="flex items-center gap-3 @max-md:gap-2.5">
          <ShopArt awning={toneOf(shop.name).art} className="w-11.5 @max-md:w-8" />
          <div className="min-w-0">
            {/* The link covers the whole row. */}
            <Link
              href={href}
              className="block truncate text-title-md after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-sm focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
            >
              {shop.name}
            </Link>
            <p className="truncate text-caption-sm text-muted">
              {order.soNumber}
              {shop.area ? `, ${shop.area}` : ""}
            </p>
          </div>
        </div>
      </td>
      <td className="px-3 @max-3xl:hidden">
        <div className="flex items-center gap-1.5">
          {order.products.map((product) => (
            <span key={product.name} title={product.name}>
              <ProductTile
                name={product.name}
                category={product.category ?? undefined}
                className="size-9.5 rounded-sm"
              />
              <span className="sr-only">{product.name}</span>
            </span>
          ))}
          <ShowIf condition={moreProducts > 0}>
            <span className="text-caption-sm text-muted">+{moreProducts}</span>
          </ShowIf>
        </div>
      </td>
      <td className="px-3 text-right tabular-nums @max-3xl:hidden">{formatCount(order.pieces)}</td>
      <td className="px-3 text-right text-title-md tabular-nums @max-md:hidden">
        {formatWholeMoney(order.totalAmount)}
      </td>
      <td className="pr-5 pl-3 whitespace-nowrap @3xl:pl-6">
        <span className={cn("font-medium", isWaiting && "font-semibold text-primary-text")}>
          {label}
        </span>
        <span className="flex gap-0.5 pt-1.5" aria-hidden="true">
          {steps.map((item) => (
            <span
              key={item}
              className={cn(
                "h-1 w-5 rounded-full",
                item > step ? "bg-hairline" : isWaiting ? "bg-primary" : "bg-ink",
              )}
            />
          ))}
        </span>
      </td>
    </tr>
  );
}
