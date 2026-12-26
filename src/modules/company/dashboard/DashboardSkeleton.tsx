import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";

const four = [0, 1, 2, 3];

// The shape of the board: the banner with its four facts, three charts, then the two lists.
export function DashboardSkeleton() {
  return (
    <div className="@container" aria-hidden="true">
      <div className="flex flex-col gap-6">
        <Panel className="overflow-hidden">
          <Skeleton className="h-104 rounded-none @3xl:h-73" />
          <div className="grid grid-cols-1 @md:grid-cols-2 @4xl:grid-cols-4">
            {four.map((item) => (
              <div key={item} className="flex items-center gap-3.5 px-5 py-4">
                <Skeleton className="size-16 shrink-0 rounded-md" />
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-6 w-28" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <div className="grid gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
          <Skeleton className="h-104 rounded-md @2xl:col-span-2 @5xl:col-span-1" />
          <Skeleton className="h-104 rounded-md" />
          <Skeleton className="h-104 rounded-md" />
        </div>
        <div className="grid gap-6 @5xl:grid-cols-3">
          <Skeleton className="h-140 rounded-md @5xl:col-span-2" />
          <Skeleton className="h-140 rounded-md" />
        </div>
      </div>
    </div>
  );
}
