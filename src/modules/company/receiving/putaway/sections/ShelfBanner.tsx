import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { TShelfPlace } from "../putaway-calc";
import { PinkBanner } from "./PinkBanner";
import { RackDrawing } from "./RackDrawing";

type TShelfBannerProps = {
  place: TShelfPlace | undefined;
  isLoading: boolean;
  productName: string;
  isHome: boolean;
  wrongCode: string;
  // On a phone the rack shows only when it is asked for.
  isRackShown: boolean;
};

// Where to carry it and where that shelf sits in its rack.
export function ShelfBanner(props: TShelfBannerProps) {
  const { place, isLoading, productName, isHome, wrongCode, isRackShown } = props;

  if (isLoading) return <Skeleton className="h-44 w-full rounded-none" />;

  return (
    <PinkBanner>
      <div className="min-w-0 pb-5" aria-live="polite">
        <p className="text-title-sm">{place ? "Take it to" : "No shelf holds this product yet"}</p>
        <p className="text-5xl font-semibold break-all">{place?.code ?? "Choose a shelf"}</p>
        {place ? (
          <p className="text-body-sm">
            {place.zoneName}, rack {place.rackCode}, level {place.level}
          </p>
        ) : null}
      </div>
      {place ? (
        <div
          className={cn(
            "w-60 max-w-full shrink-0 rounded-t-sm bg-canvas px-3 pt-2",
            !isRackShown && "max-md:hidden",
          )}
        >
          <RackDrawing {...{ place, productName, isHome, wrongCode }} />
        </div>
      ) : null}
    </PinkBanner>
  );
}
