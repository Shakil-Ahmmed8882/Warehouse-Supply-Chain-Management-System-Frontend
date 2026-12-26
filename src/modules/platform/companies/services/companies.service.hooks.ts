"use client";

import {
  type InfiniteData,
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import type { TPlatformDashboard } from "../../dashboard/platform-dashboard.types";
import { platformKeys } from "../../platform-keys";
import type { TCompany, TCompanyFilters, TCompanyStatus } from "../companies.types";
import { getCompanies, runCompanyCommand, type TCompanyCommand } from "./companies.service";

export function useCompanies(filters: TCompanyFilters) {
  return useInfiniteQuery({
    queryKey: platformKeys.list("companies", filters),
    queryFn: ({ pageParam, signal }) => getCompanies(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

type TCompanyPages = InfiniteData<TApiResult<TCompany[], TOffsetMeta>>;
type TCommandInput = { company: TCompany; command: TCompanyCommand };

const companyListsKey = platformKeys.custom("companies", "list");
const dashboardKey = platformKeys.custom("dashboard");
const commandKey = platformKeys.custom("companies", "command");

// Optimistic: the card changes, or leaves a list filtered by status, before the server answers. A
// failure puts everything back. The messages are here because the card may already be gone.
export function useCompanyCommand() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: commandKey,
    mutationFn: (input: TCommandInput) => runCompanyCommand(input.company.id, input.command),
    meta: { showsErrorInPlace: true },
    onMutate: async ({ company, command }: TCommandInput) => {
      const status: TCompanyStatus = command === "suspend" ? "SUSPENDED" : "ACTIVE";
      // A read that is still running would bring the old status back.
      await Promise.all([
        queryClient.cancelQueries({ queryKey: companyListsKey }),
        queryClient.cancelQueries({ queryKey: dashboardKey }),
      ]);
      const lists = queryClient.getQueriesData<TCompanyPages>({ queryKey: companyListsKey });
      const dashboard = queryClient.getQueryData<TPlatformDashboard>(dashboardKey);

      for (const [key, pages] of lists) {
        const filters = key.at(-1) as TCompanyFilters;
        if (pages) queryClient.setQueryData(key, withStatus(pages, company.id, status, filters));
      }
      if (dashboard) {
        queryClient.setQueryData(dashboardKey, withMovedCompany(dashboard, company.id, status));
      }
      return { lists, dashboard };
    },
    onSuccess: (_, { company, command }) => {
      toast.success(command === "suspend" ? "Company suspended" : "Company is active again", {
        description:
          command === "suspend"
            ? `${company.name} is now in the Suspended list.`
            : `${company.name} is back in the Active list.`,
      });
    },
    onError: (error, { company }, before) => {
      before?.lists.forEach(([key, pages]) => queryClient.setQueryData(key, pages));
      if (before?.dashboard) queryClient.setQueryData(dashboardKey, before.dashboard);
      toast.error(`${company.name} was not changed`, { description: error.message });
    },
    onSettled: () => {
      // With another change still on its way, a reload now would show its old status for a moment.
      if (queryClient.isMutating({ mutationKey: commandKey }) > 1) return;
      void queryClient.invalidateQueries({ queryKey: companyListsKey });
      void queryClient.invalidateQueries({ queryKey: dashboardKey });
    },
  });
}

// Changes one company in the loaded pages, or drops it when the list shows only the other status.
function withStatus(
  data: TCompanyPages,
  companyId: string,
  status: TCompanyStatus,
  filters: TCompanyFilters,
): TCompanyPages {
  const isListed = data.pages.some((page) => page.data.some(({ id }) => id === companyId));
  if (!isListed) return data;
  const isDropped = filters.status !== "all" && filters.status !== status;

  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      data: isDropped
        ? page.data.filter(({ id }) => id !== companyId)
        : page.data.map((company) => (company.id === companyId ? { ...company, status } : company)),
      meta: page.meta && isDropped ? { ...page.meta, total: page.meta.total - 1 } : page.meta,
    })),
  };
}

function withMovedCompany(
  dashboard: TPlatformDashboard,
  companyId: string,
  status: TCompanyStatus,
): TPlatformDashboard {
  const { active, suspended, total } = dashboard.companies;
  const step = status === "ACTIVE" ? 1 : -1;
  return {
    ...dashboard,
    companies: { total, active: active + step, suspended: suspended - step },
    recentCompanies: dashboard.recentCompanies.map((company) =>
      company.id === companyId ? { ...company, status } : company,
    ),
  };
}
