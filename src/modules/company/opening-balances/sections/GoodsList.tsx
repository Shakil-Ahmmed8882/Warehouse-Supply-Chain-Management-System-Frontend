import { Boxes } from "lucide-react";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/formatDate";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { isExpired } from "../opening-balances-form";
import type { TOpeningGoods } from "../opening-balances.types";
import { EntryState } from "./EntryState";

type TGoodsListProps = {
  goods: TOpeningGoods[];
  today: string;
  onRemove: (id: string) => void;
};

export function GoodsList(props: TGoodsListProps) {
  const { goods, today, onRemove } = props;

  return (
    <NoResultFoundWrapper
      data={goods}
      icon={Boxes}
      title="No goods yet"
      description="Walk along your shelves and add what is on each one."
      className="min-h-48"
    >
      <ul className="divide-y divide-hairline-soft">
        {goods.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 py-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col text-body-sm text-muted">
                <span className="text-title-sm break-words text-ink">{item.productName}</span>
                <span>
                  {item.warehouseName} · {item.shelf}
                </span>
                <span>
                  {item.batch ? `${item.batch}, ${formatDate(item.expiresOn)}` : "No batch"}
                </span>
              </div>
              <div className="flex shrink-0 flex-col items-end text-body-sm text-muted">
                <span className="text-title-sm text-ink tabular-nums">
                  {formatBdt(item.quantity * item.buyingPrice)}
                </span>
                <span>
                  {formatCount(item.quantity)} × BDT {formatCount(item.buyingPrice)}
                </span>
              </div>
            </div>
            {isExpired(item, today) && (
              <Badge variant="error" className="w-fit">
                Expired · goes to quarantine
              </Badge>
            )}
            <EntryState
              state={item.state}
              name={`${item.productName}, ${item.shelf}`}
              onRemove={() => onRemove(item.id)}
            />
          </li>
        ))}
      </ul>
    </NoResultFoundWrapper>
  );
}
