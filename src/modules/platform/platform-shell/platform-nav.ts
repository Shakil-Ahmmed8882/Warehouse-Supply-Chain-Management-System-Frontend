import {
  Building2,
  CreditCard,
  LayoutDashboard,
  MessageSquareWarning,
  Server,
  Tags,
} from "lucide-react";
import type { TShellPage } from "@/modules/shared/app-shell/nav.types";

// Only routes that exist are listed. Segments follow /platform/.
// The Platform Admin manages companies and plans and never touches a company's stock or orders.
export const platformPages: TShellPage[] = [
  { label: "Dashboard", segment: "dashboard", icon: LayoutDashboard },
  { label: "Companies", segment: "companies", icon: Building2 },
  { label: "Plans", segment: "plans", icon: Tags },
  { label: "Subscriptions", segment: "subscriptions", icon: CreditCard },
  { label: "Problem reports", segment: "problem-reports", icon: MessageSquareWarning },
  { label: "System", segment: "system", icon: Server },
];
