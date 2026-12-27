"use client";

import { useQuery } from "@tanstack/react-query";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/configs/env_config";
import { loadMockRecords } from "@/lib/mockAdapter";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ActivitySection } from "./sections/ActivitySection";
import type { TActivityEntry } from "./activity.types";

type TSampleActivity = {
  id: string;
  // Null on what the system did by itself.
  actor: { name: string } | null;
  actorRoleLabel: string;
  warehouse: { id: string; name: string } | null;
  entityType: string;
  entity?: { id: string };
  entityId?: string;
  summary: string;
  createdAt: string;
};

const categories: Record<string, string> = {
  purchase_order: "Buying",
  sales_order: "Selling",
  delivery: "Selling",
  shop_payment: "Money",
  supplier_payment: "Money",
  stock_count: "Stock",
  batch: "Stock",
  stock_adjustment: "Stock",
  transfer: "Stock",
  member: "People and access",
  permission: "People and access",
  quarantine_decision: "Stock",
  goods_receipt: "Buying",
  shop_return: "Selling",
};
const routes: Record<string, string> = {
  purchase_order: "purchase-orders",
  sales_order: "sales-orders",
  delivery: "dispatch",
  batch: "batches",
};

function toEntry(row: TSampleActivity): TActivityEntry {
  const id = row.entity?.id ?? row.entityId;
  const route = routes[row.entityType];
  return {
    id: row.id,
    at: new Date(Date.parse(row.createdAt) + 6 * 3600000).toISOString().slice(0, 16),
    personName: row.actor?.name ?? "StockFlow",
    personRole: row.actorRoleLabel,
    action: row.summary,
    detail: "",
    warehouseName: row.warehouse?.name ?? "",
    category: categories[row.entityType] ?? "Other",
    href: route && id ? `${route}/${id}` : undefined,
  };
}

export function ActivityHomeLayout() {
  const { role, activeCompany, membership } = useWorkspaceSession();
  const { warehouseId } = useWarehouseScope();
  const base = `/workspace/${activeCompany.slug}`;
  const sample = useQuery({
    queryKey: [activeCompany.id, membership.id, "activity-sample", warehouseId],
    enabled: env.apiMocks && role !== "staff",
    queryFn: async () => {
      const allowed = new Set(membership.warehouses.map((warehouse) => warehouse.id));
      const result = await loadMockRecords<TSampleActivity>("activities", {
        limit: 1000,
        filter: (row) =>
          warehouseId
            ? row.warehouse?.id === warehouseId
            : role === "owner" || (!!row.warehouse && allowed.has(row.warehouse.id)),
      });
      return result.data.map(toEntry);
    },
  });
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;
  if (!env.apiMocks)
    return (
      <div className="flex flex-col gap-5">
        <PageHeader
          title="Activity"
          description="A read-only history of what changed, who changed it and when."
        />
        <ErrorState message="Live activity history is not available from the connected API yet." />
      </div>
    );
  if (sample.isError) return <ErrorState error={sample.error} onRetry={() => sample.refetch()} />;
  if (!sample.data) return <Skeleton className="h-80 w-full" />;
  const today =
    sample.data
      .map((entry) => entry.at.slice(0, 10))
      .sort()
      .at(-1) ?? "2026-12-19";
  return <ActivitySection entries={sample.data} today={today} base={base} />;
}
