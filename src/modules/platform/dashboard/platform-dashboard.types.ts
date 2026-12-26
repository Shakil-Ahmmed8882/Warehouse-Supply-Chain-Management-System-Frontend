import { z } from "zod";
import { companySchema } from "../companies/companies.types";
import { healthCheckSchema } from "../system-health/system-health.types";

export const platformDashboardSchema = z.object({
  companies: z.object({ total: z.number(), active: z.number(), suspended: z.number() }),
  plansInUse: z.object({ starter: z.number(), business: z.number(), trial: z.number() }),
  // The backend has no source for these two yet and leaves them out; the screens hide their cards.
  openProblemReports: z.number().optional(),
  health: z.array(healthCheckSchema).optional(),
  recentCompanies: z.array(companySchema),
});
export type TPlatformDashboard = z.infer<typeof platformDashboardSchema>;
