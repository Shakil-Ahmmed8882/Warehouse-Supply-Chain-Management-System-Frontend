import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock } from "@/lib/mockAdapter";
import {
  dashboardBoardSchema,
  managementDashboardSchema,
  staffDashboardSchema,
  type TDashboardBoard,
  type TManagementDashboard,
  type TStaffDashboard,
} from "../dashboard.types";

// `warehouseId` "" means every warehouse the person may see.
function warehouseQuery(warehouseId: string) {
  return { warehouseId: warehouseId || undefined };
}

// The mock has one file per role, like the real server answers one payload per role.
export async function getDashboard(
  role: "owner" | "manager",
  warehouseId: string,
  signal?: AbortSignal,
): Promise<TManagementDashboard> {
  if (env.apiMocks) return (await loadMock<TManagementDashboard>(`dashboard.${role}`)).data;
  return (
    await apiClient<TManagementDashboard>("/dashboard", {
      query: warehouseQuery(warehouseId),
      signal,
      schema: managementDashboardSchema,
    })
  ).data;
}

export async function getDashboardBoard(
  warehouseId: string,
  signal?: AbortSignal,
): Promise<TDashboardBoard> {
  if (env.apiMocks) return (await loadMock<TDashboardBoard>("dashboard.board")).data;
  return (
    await apiClient<TDashboardBoard>("/dashboard/board", {
      query: warehouseQuery(warehouseId),
      signal,
      schema: dashboardBoardSchema,
    })
  ).data;
}

export async function getStaffDashboard(signal?: AbortSignal): Promise<TStaffDashboard> {
  if (env.apiMocks) return (await loadMock<TStaffDashboard>("dashboard.staff")).data;
  return (await apiClient<TStaffDashboard>("/dashboard", { signal, schema: staffDashboardSchema }))
    .data;
}
