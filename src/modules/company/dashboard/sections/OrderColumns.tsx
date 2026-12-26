import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { formatWholeMoney } from "@/lib/money";
import { BoardKey, BoardPanel } from "./BoardPanel";

export type TOrderColumn = {
  id: string;
  name: string;
  total: string;
  // The part of the total that waits for a decision.
  waiting: string;
  // What stands under the column: the goods, or the shop.
  picture: ReactNode;
  href: string;
};

type TOrderColumnsProps = {
  title: string;
  days: number;
  columns: TOrderColumn[];
  total: string;
  // What the ink part means.
  fine: string;
  empty: { icon: LucideIcon; title: string; description: string };
};

const plotHeight = 150;

// Orders per supplier or per shop: ink is decided, pink waits for you.
export function OrderColumns(props: TOrderColumnsProps) {
  const { title, days, columns, total, fine, empty } = props;
  const largest = Math.max(1, ...columns.map((column) => Number(column.total)));
  // A small amount next to a large one stays visible.
  const height = (value: number) => Math.max(4, Math.round((value / largest) * plotHeight));

  return (
    <BoardPanel title={title} footer={<BoardKey fine={fine} urgent="Waiting" total={total} />}>
      <NoResultFoundWrapper data={columns} {...empty}>
        <p className="px-5 text-caption-sm text-muted">Last {days} days, in BDT</p>
        <ul className="flex flex-1 items-end px-3 pt-4 pb-3">
          {columns.map((column) => {
            const waiting = Number(column.waiting);
            const decided = Number(column.total) - waiting;
            return (
              <li key={column.id} className="min-w-0 flex-1">
                <Link href={column.href} className="group flex flex-col items-center rounded-sm">
                  <span className="pb-2 text-body-sm font-semibold tabular-nums">
                    {formatWholeMoney(column.total)}
                  </span>
                  <span className="flex w-full flex-col items-center gap-0.5 border-b border-border-strong px-2">
                    {waiting > 0 ? (
                      <span
                        className="w-full max-w-16 rounded-xs bg-primary"
                        style={{ height: height(waiting) }}
                      />
                    ) : null}
                    {decided > 0 ? (
                      <span
                        className="w-full max-w-16 rounded-xs bg-ink"
                        style={{ height: height(decided) }}
                      />
                    ) : null}
                  </span>
                  <span className="flex h-10 items-center justify-center">{column.picture}</span>
                  <span className="line-clamp-2 h-9 px-1 text-center text-caption-sm break-words text-body underline-offset-4 group-hover:underline">
                    {column.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </NoResultFoundWrapper>
    </BoardPanel>
  );
}
