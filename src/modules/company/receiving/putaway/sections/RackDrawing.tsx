import { Package } from "lucide-react";
import type { ReactNode } from "react";
import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { isSameCode, type TShelfPlace } from "../putaway-calc";

type TRackRow = {
  id: string;
  code?: string;
  note?: string;
  // "go" is the shelf to take it to, "no" the shelf that was scanned by mistake.
  tone?: "go" | "no";
  items?: ReactNode;
};

type TRackProps = {
  // Top shelf first.
  rows: TRackRow[];
  // Without a label the rack is only a picture.
  label?: string;
  rowClassName: string;
  className?: string;
};

// A warehouse rack seen from the front.
export function Rack(props: TRackProps) {
  const { rows, label, rowClassName, className } = props;

  return (
    <div
      aria-hidden={label ? undefined : true}
      className={cn("relative w-full px-2 pb-2 text-ink", className)}
    >
      <span className="absolute inset-y-0 left-0 w-2 rounded-xs bg-surface-strong" />
      <span className="absolute inset-y-0 right-0 w-2 rounded-xs bg-surface-strong" />
      <ul aria-label={label}>
        {rows.map((row) => (
          <li key={row.id} aria-current={row.tone === "go" ? "location" : undefined}>
            <span
              aria-hidden="true"
              className={cn(
                "flex items-end justify-center gap-1 overflow-hidden px-1 pb-0.5",
                rowClassName,
                row.tone === "go" && "bg-primary-soft",
                row.tone === "no" && "bg-error-soft",
              )}
            >
              {row.items}
            </span>
            <span
              className={cn(
                "flex h-5 items-center justify-between gap-2 bg-surface-strong px-2 text-badge whitespace-nowrap",
                row.tone === "go" && "bg-primary text-on-primary",
                row.tone === "no" && "bg-error-strong text-on-primary",
              )}
            >
              <span>{row.code}</span>
              <span className="truncate font-medium">{row.note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type TShelfPackProps = {
  name: string;
  // Drawn faint in a dashed place: it is not on the shelf yet.
  isComing?: boolean;
  className?: string;
};

export function ShelfPack(props: TShelfPackProps) {
  const { name, isComing, className } = props;
  return (
    <span
      className={cn(
        "flex size-7 min-w-0 items-center justify-center",
        isComing && "rounded-xs border border-dashed border-hairline bg-canvas",
        className,
      )}
    >
      <PackArt
        kind={packKindOf(name)}
        className={cn(isComing ? "size-3/4 opacity-45" : "size-full", toneOf(name).art)}
      />
    </span>
  );
}

type TRackDrawingProps = {
  place: TShelfPlace;
  productName: string;
  // The shelf to go to already holds this product.
  isHome: boolean;
  isSaved?: boolean;
  wrongCode?: string;
};

// The real rack of the shelf to go to, with that shelf marked. The map tells how many pieces each
// shelf holds, not which product, so other shelves show plain boxes.
export function RackDrawing(props: TRackDrawingProps) {
  const { place, productName, isHome, isSaved, wrongCode } = props;

  const rows = place.rack.toReversed().map((shelf): TRackRow => {
    const isTarget = shelf.id === place.id;
    const isWrong = !isTarget && !!wrongCode && isSameCode(wrongCode, shelf.code);
    let note = shelf.pieces > 0 ? `${formatCount(shelf.pieces)} pieces` : "Empty";
    if (isWrong) note = "You scanned this one";
    else if (isTarget && !isSaved) {
      note = `Take it here, ${shelf.pieces > 0 ? `${formatCount(shelf.pieces)} now` : "empty"}`;
    }

    return {
      id: shelf.id,
      code: shelf.code,
      note,
      tone: isTarget ? "go" : isWrong ? "no" : undefined,
      items: isTarget ? (
        <>
          {isHome ? (
            [0, 1, 2].map((pack) => <ShelfPack key={pack} name={productName} className="size-5" />)
          ) : (
            <Boxes pieces={isSaved ? 0 : shelf.pieces} />
          )}
          {[0, 1, 2].map((pack) => (
            <ShelfPack key={pack} name={productName} isComing={!isSaved} className="size-5" />
          ))}
        </>
      ) : (
        <Boxes pieces={shelf.pieces} />
      ),
    };
  });

  return <Rack label={`Rack ${place.rackCode}`} rows={rows} rowClassName="h-7" />;
}

// How full a shelf looks: one to three boxes.
function Boxes(props: { pieces: number }) {
  const { pieces } = props;
  let count = 0;
  if (pieces > 0) count = 1;
  if (pieces > 100) count = 2;
  if (pieces > 500) count = 3;

  return Array.from({ length: count }, (_, box) => (
    <Package key={box} className="size-5 text-muted-soft" />
  ));
}
