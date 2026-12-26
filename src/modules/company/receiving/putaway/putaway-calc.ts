import { formatDate } from "@/lib/formatDate";
import type { TWarehouseMap } from "@/modules/company/warehouses/warehouses.types";
import type { TPutawayTask } from "./putaway.types";

export function isExpired(task: TPutawayTask, today: string) {
  const expiry = task.batch?.expiryDate;
  return !!expiry && expiry.slice(0, 10) < today;
}

// Codes are compared as people read them: capitals and outer spaces do not matter.
export function isSameCode(typed: string, code: string | null | undefined) {
  return !!code && typed.trim().toLowerCase() === code.toLowerCase();
}

export type TShelfPlace = {
  id: string;
  code: string;
  pieces: number;
  zoneName: string;
  rackCode: string;
  // 1 is the lowest shelf of the rack.
  level: number;
  rack: { id: string; code: string; pieces: number }[];
};

// Every shelf goods can be put on: the backend takes only active storage shelves.
export function getShelfPlaces(map: TWarehouseMap): TShelfPlace[] {
  return map.zones.flatMap((zone) =>
    zone.racks.flatMap((rack) => {
      const shelves = rack.shelves.toSorted((a, b) =>
        a.code.localeCompare(b.code, "en", { numeric: true }),
      );
      return shelves.flatMap((shelf, index) =>
        shelf.type === "SHELF" && shelf.isActive && shelf.state !== "BLOCKED"
          ? [
              {
                id: shelf.id,
                code: shelf.code,
                pieces: shelf.pieces,
                zoneName: zone.name,
                rackCode: rack.code,
                level: index + 1,
                rack: shelves,
              },
            ]
          : [],
      );
    }),
  );
}

// The shelf as it stands once the pieces are on it, before the map is read again.
export function addPieces(place: TShelfPlace, quantity: number): TShelfPlace {
  return {
    ...place,
    pieces: place.pieces + quantity,
    rack: place.rack.map((shelf) =>
      shelf.id === place.id ? { ...shelf, pieces: shelf.pieces + quantity } : shelf,
    ),
  };
}

export function getBatchLine(task: TPutawayTask) {
  const { batch } = task;
  if (!batch) return undefined;
  const until = batch.expiryDate ? `, until ${formatDate(batch.expiryDate.slice(0, 10))}` : "";
  return `Batch ${batch.batchNumber}${until}`;
}
