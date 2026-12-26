import { X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { TruckMark } from "@/components/art/TruckMark";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";

type TDeliveryBannerProps = {
  label: string;
  figure: number;
  total: number;
  // The packs in the crate beside the truck; a damaged one is crossed out.
  crate: { name: string; isDamaged?: boolean }[];
};

// The pink top of the receiving windows: one big number and the delivery on the road.
export function DeliveryBanner(props: TDeliveryBannerProps) {
  const { label, figure, total, crate } = props;

  return (
    <div className="bg-primary text-on-primary">
      <div className="flex items-end justify-between gap-6 px-6 pt-5 sm:px-8">
        <div className="pb-4" aria-live="polite">
          <p className="text-title-sm">{label}</p>
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-5xl font-semibold tabular-nums">{formatCount(figure)}</span>
            <span className="text-title-md">of {formatCount(total)} pieces</span>
          </p>
        </div>
        <div className="flex items-end gap-4 max-sm:hidden" aria-hidden="true">
          <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-40" />
          <div className="mb-1 grid grid-cols-5 gap-1.5 rounded-sm bg-canvas p-2">
            {crate.slice(0, 10).map((pack, position) =>
              pack.isDamaged ? (
                <span
                  key={position}
                  className="flex size-6 items-center justify-center rounded-xs bg-error-strong text-on-primary"
                >
                  <X className="size-4" />
                </span>
              ) : (
                <PackArt
                  key={position}
                  kind={packKindOf(pack.name)}
                  className={cn("size-6", toneOf(pack.name).art)}
                />
              ),
            )}
          </div>
        </div>
      </div>
      <div className="road h-4" />
    </div>
  );
}
