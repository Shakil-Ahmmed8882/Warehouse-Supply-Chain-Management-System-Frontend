// The logins of the local demo database only, in the order the work flows. Shops have no login:
// the "Shop sales" staff member takes their orders and payments.
export type TDemoAccount = {
  label: string;
  hint: string;
  email: string;
  initials: string;
  // Colours of the round badge.
  badge: string;
};

export const DEMO_PASSWORD = "stockflow-demo-2026";

export const demoAccounts: TDemoAccount[] = [
  {
    label: "Platform owner",
    hint: "All companies and plans",
    email: "platform@example.com",
    initials: "PO",
    badge: "bg-luxe-soft text-luxe",
  },
  {
    label: "Company owner",
    hint: "Everything in the company",
    email: "owner@example.com",
    initials: "CO",
    badge: "bg-primary-soft text-primary-text",
  },
  {
    label: "Warehouse manager",
    hint: "Orders, approvals and dispatch",
    email: "manager@example.com",
    initials: "WM",
    badge: "bg-info-soft text-info",
  },
  {
    label: "Warehouse staff",
    hint: "Receive, shelve, pick and deliver",
    email: "staff@example.com",
    initials: "WS",
    badge: "bg-success-soft text-success",
  },
  {
    label: "Shop sales",
    hint: "Staff: shop orders and payments",
    email: "sales@example.com",
    initials: "SS",
    badge: "bg-warning-soft text-warning",
  },
  {
    label: "Supplier",
    hint: "Supplier portal",
    email: "supplier@example.com",
    initials: "SP",
    badge: "bg-pack-sky-soft text-pack-sky",
  },
];
