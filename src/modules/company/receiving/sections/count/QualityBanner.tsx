import { X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";

// Large packs drawn on the banner; the numbers carry the real count.
const PACKS_DRAWN = 8;

type TQualityBannerProps = { name: string; arrived: number; damaged: number };

// The pink top of the check: the good pieces, with the damaged packs tipped over.
export function QualityBanner(props: TQualityBannerProps) {
  const { name, arrived, damaged } = props;
  const good = arrived - damaged;
  const tipped = Math.min(damaged, PACKS_DRAWN);
  const upright = Math.min(good, PACKS_DRAWN - tipped);
  const kind = packKindOf(name);
  const art = cn("size-10 lg:size-13", toneOf(name).art);

  return (
    <div className="bg-primary text-on-primary">
      <div className="flex min-h-31 items-end justify-between gap-6 px-6 pt-5 sm:px-8">
        <div className="pb-4">
          <p className="text-title-sm">Good pieces</p>
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-5xl font-semibold tabular-nums">{formatCount(good)}</span>
            <span className="text-title-md">of {formatCount(arrived)} pieces</span>
          </p>
        </div>
        <div className="mb-2 flex items-end gap-2 max-md:hidden" aria-hidden="true">
          {Array.from({ length: upright }, (_, position) => (
            <span key={position} className="rounded-sm bg-canvas p-1">
              <PackArt kind={kind} className={art} />
            </span>
          ))}
          {Array.from({ length: tipped }, (_, position) => (
            <span
              key={`damaged-${position}`}
              className="relative ml-2 translate-y-1 rotate-14 rounded-sm bg-picture p-1"
            >
              <PackArt kind={kind} className={art} />
              <span className="absolute -top-2 -right-2 flex size-5.5 items-center justify-center rounded-full bg-error-strong">
                <X className="size-3.5" />
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="road h-4" />
    </div>
  );
}
