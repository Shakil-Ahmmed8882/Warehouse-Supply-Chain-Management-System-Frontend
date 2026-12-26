"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getDashboard, getDashboardBoard, getStaffDashboard } from "./dashboard.service";

function useDashboardKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

// The menu and the dashboard read the same board, so one request serves both.
function boardQuery(
  keys: ReturnType<typeof useDashboardKeys>,
  warehouseId: ReturnType<typeof useWarehouseScope>["warehouseId"],
) {
  return {
    queryKey: keys.custom("dashboard", "board", { warehouseId }),
    queryFn: ({ signal }: { signal: AbortSignal }) => getDashboardBoard(warehouseId, signal),
  };
}

// How much work of each kind waits for this person, for the numbers in the menu. Staff have no board.
export function useWaitingCounts() {
  const { role } = useWorkspaceSession();
  const { warehouseId } = useWarehouseScope();
  const keys = useDashboardKeys();
  const board = useQuery({
    ...boardQuery(keys, warehouseId),
    enabled: role !== "staff",
    placeholderData: keepPreviousData,
  });
  return board.data?.waiting.counts ?? null;
}

// The figures and the board of the warehouse picked in the top bar, read together. They are read
// again on every visit, because the user mostly comes back after finishing one of the jobs. While
// another warehouse loads, the last one stays on screen.
export function useCompanyDashboard() {
  const { role } = useWorkspaceSession();
  const { warehouseId } = useWarehouseScope();
  const keys = useDashboardKeys();
  const shared = {
    enabled: role !== "staff",
    placeholderData: keepPreviousData,
    refetchOnMount: "always",
  } as const;

  const figures = useQuery({
    queryKey: keys.custom("dashboard", { warehouseId }),
    queryFn: ({ signal }) =>
      getDashboard(role === "owner" ? "owner" : "manager", warehouseId, signal),
    ...shared,
  });
  const board = useQuery({ ...boardQuery(keys, warehouseId), ...shared });
  return { figures, board };
}

export function useStaffDashboard() {
  const keys = useDashboardKeys();
  return useQuery({
    queryKey: keys.custom("dashboard", "staff"),
    queryFn: ({ signal }) => getStaffDashboard(signal),
  });
}
