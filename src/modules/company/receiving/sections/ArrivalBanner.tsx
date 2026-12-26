import { PackArt } from "@/components/art/PackArt";
import { TruckMark } from "@/components/art/TruckMark";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TReceivingLine } from "../receiving.types";

// Packs drawn in the crate, shared out between the products.
const CRATE_SIZE = 10;

type TArrivalBannerProps = { pieces: number; lines: TReceivingLine[] };

// The pink top of one delivery: what is still to come, and the load on the road.
export function ArrivalBanner(props: TArrivalBannerProps) {
  const { pieces, lines } = props;
  const share = Math.ceil(CRATE_SIZE / lines.length);
  const crate = lines
    .flatMap((line) =>
      Array.from({ length: Math.min(line.quantityOutstanding, share) }, () => line.product.name),
    )
    .slice(0, CRATE_SIZE);

  return (
    <div className="bg-primary text-on-primary">
      <div className="flex items-end justify-between gap-6 px-4 pt-4 sm:px-6">
        <div className="pb-4">
          <p className="text-title-sm">Still to come</p>
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-5xl font-semibold tabular-nums">{formatCount(pieces)}</span>
            <span className="text-title-md">{pieces === 1 ? "piece" : "pieces"}</span>
          </p>
        </div>
        <div className="flex items-end gap-4 max-sm:hidden" aria-hidden="true">
          <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-36" />
          <div className="mb-1 grid grid-cols-5 gap-1.5 rounded-sm bg-canvas p-2 lg:hidden xl:grid">
            {crate.map((name, position) => (
              <PackArt
                key={position}
                kind={packKindOf(name)}
                className={cn("size-6", toneOf(name).art)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="road h-4" />
    </div>
  );
}
