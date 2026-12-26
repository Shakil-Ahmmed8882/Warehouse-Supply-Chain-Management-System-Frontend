import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import { isExpired } from "../putaway-calc";
import type { TPutawayTask } from "../putaway.types";
import { PinkBanner } from "./PinkBanner";
import { Rack, ShelfPack } from "./RackDrawing";

type TWaitingBannerProps = { tasks: TPutawayTask[]; pieces: number; today: string };

// Packs in each layer of the two drawn pallets, top layer first.
const stackLayers = [
  [3, 4, 5],
  [2, 3, 4],
];

// What waits on the floor and where it goes.
export function WaitingBanner(props: TWaitingBannerProps) {
  const { tasks, pieces, today } = props;
  const shelved = tasks.filter((task) => !isExpired(task, today)).slice(0, 2);
  const warehouses = new Set(tasks.map((task) => task.warehouse.name));

  return (
    <PinkBanner className="rounded-md">
      <div className="pb-6">
        <p className="text-title-sm">Waiting for a shelf</p>
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-5xl font-semibold tabular-nums">{formatCount(pieces)}</span>
          <span className="text-title-md">pieces in the receiving area</span>
        </p>
        <p className="text-body-sm">Shops can buy them once they are on a shelf.</p>
      </div>
      <div className="flex items-end gap-4 max-md:hidden" aria-hidden="true">
        <div className="text-center max-xl:hidden">
          <div className="flex items-end gap-3 rounded-sm bg-canvas px-4 pt-3 pb-1">
            {tasks.slice(0, 2).map((task, index) => (
              <PalletStack
                key={task.stockBalanceId}
                name={task.product.name}
                pieces={task.onHand}
                layers={stackLayers[index]}
              />
            ))}
          </div>
          <p className="py-1.5 text-micro">Receiving area</p>
        </div>
        {shelved.length > 0 ? (
          <>
            <svg
              viewBox="0 0 70 20"
              fill="none"
              stroke="currentColor"
              className="mb-20 h-5 w-16 max-xl:hidden"
            >
              <path d="M0 10H67" strokeDasharray="6 5" />
              <path d="M60 3l8 7-8 7" />
            </svg>
            <div className="w-60 text-center">
              <div className="rounded-sm bg-canvas px-3 pt-2">
                <Rack
                  rowClassName="h-10"
                  rows={shelved.toReversed().map((task) => ({
                    id: task.stockBalanceId,
                    code: task.suggestedShelf?.code ?? "New shelf",
                    items: Array.from({ length: Math.min(task.onHand, 6) }, (_, pack) => (
                      <ShelfPack key={pack} name={task.product.name} isComing />
                    )),
                  }))}
                />
              </div>
              <p className="py-1.5 text-micro">
                {warehouses.size === 1 ? `${[...warehouses][0]} shelves` : "Shelves"}
              </p>
            </div>
          </>
        ) : null}
      </div>
    </PinkBanner>
  );
}

type TPalletStackProps = { name: string; pieces: number; layers: number[] };

// Packs stacked on a wooden pallet, filled from the bottom; never more packs than pieces.
function PalletStack(props: TPalletStackProps) {
  const { name, pieces, layers } = props;
  const tone = toneOf(name);
  const counts = layers.map((size, layer) => {
    const below = layers.slice(layer + 1).reduce((sum, width) => sum + width, 0);
    return Math.max(0, Math.min(size, pieces - below));
  });

  return (
    <div className="flex min-w-36 flex-col items-stretch">
      {counts.map((count, layer) => (
        <div key={layer} className="-mt-0.5 flex justify-center">
          {Array.from({ length: count }, (_, pack) => (
            <PackArt key={pack} kind={packKindOf(name)} className={cn("size-7", tone.art)} />
          ))}
        </div>
      ))}
      <span className="mt-1 h-2 rounded-xs bg-pack-brown" />
      <span className="flex justify-between px-1.5">
        {[0, 1, 2].map((foot) => (
          <span key={foot} className="h-2 w-8 rounded-b-xs bg-pack-brown" />
        ))}
      </span>
    </div>
  );
}
