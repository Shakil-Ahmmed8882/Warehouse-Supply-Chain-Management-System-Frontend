"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Panel } from "@/components/Panel";
import { Avatar } from "@/components/Avatar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatMoney } from "@/lib/money";
import { useCompanies } from "../../companies/services/companies.service.hooks";
import { usePlatformDashboard } from "../../dashboard/services/platform-dashboard.service.hooks";
import type { TPlatformPlan } from "../plans.types";
import { useUpdatePlan } from "../services/plans.service.hooks";

type TDraft = { plan: TPlatformPlan; monthlyPrice: string; warehouses: string; users: string };
type TPlansSectionProps = { plans: TPlatformPlan[] };

export function PlansSection(props: TPlansSectionProps) {
  const { plans } = props;
  const [draft, setDraft] = useState<TDraft | null>(null);
  const update = useUpdatePlan();
  const dashboard = usePlatformDashboard();
  const companies = useCompanies({ q: "", status: "all", plan: "all" });
  const rows = companies.data?.pages.flatMap((page) => page.data) ?? [];
  const [error, setError] = useState("");
  // The dashboard counts are the ones the dashboard page shows, so both pages agree.
  const planCount = (plan: TPlatformPlan) => {
    const inUse = dashboard.data?.plansInUse;
    if (plan.code === "STARTER") return inUse?.starter ?? plan.companyCount;
    if (plan.code === "BUSINESS") return inUse?.business ?? plan.companyCount;
    return plan.companyCount;
  };
  function save() {
    if (!draft) return;
    const price = Number(draft.monthlyPrice);
    const maxWarehouses = Number(draft.warehouses);
    const maxUsers = Number(draft.users);
    if (
      !draft.monthlyPrice.trim() ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(maxWarehouses) ||
      maxWarehouses < 1 ||
      !Number.isInteger(maxUsers) ||
      maxUsers < 1
    ) {
      setError("Enter a valid price and whole limits of at least one.");
      return;
    }
    setError("");
    update.mutate(
      { id: draft.plan.id, change: { monthlyPrice: price.toFixed(2), maxWarehouses, maxUsers } },
      {
        onSuccess: () => {
          toast.success(`${draft.plan.name} plan saved`);
          setDraft(null);
        },
        onError: (failure) => setError(failure.message),
      },
    );
  }
  return (
    <Panel className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="grid gap-5 md:grid-cols-2">
        {plans
          .filter((plan) => plan.isActive)
          .map((plan) => {
            const active = draft?.plan.id === plan.id;
            const count = planCount(plan);
            const users = rows.filter((company) => company.plan?.id === plan.id);
            return (
              <section key={plan.id} className="flex flex-col gap-4 rounded-md p-5 shadow-card">
                <header className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-display-lg font-semibold">{plan.name}</h2>
                  {active ? (
                    <span className="rounded-full bg-primary-soft px-3 py-2 text-body-sm text-primary-text">
                      You are changing this
                    </span>
                  ) : (
                    <BaseButton
                      variant="secondary"
                      size="sm"
                      disabled={draft !== null}
                      onClick={() => {
                        setError("");
                        setDraft({
                          plan,
                          monthlyPrice: plan.monthlyPrice,
                          warehouses: String(plan.maxWarehouses),
                          users: String(plan.maxUsers),
                        });
                      }}
                    >
                      Change
                    </BaseButton>
                  )}
                </header>
                <div className="flex flex-col gap-2 border-b border-hairline-soft pb-4">
                  <Label htmlFor={`price-${plan.id}`}>Price each month (BDT)</Label>
                  {active && draft ? (
                    <Input
                      id={`price-${plan.id}`}
                      type="number"
                      min={0}
                      value={draft.monthlyPrice}
                      onChange={(event) => setDraft({ ...draft, monthlyPrice: event.target.value })}
                    />
                  ) : (
                    <p className="text-display-sm tabular-nums">{formatMoney(plan.monthlyPrice)}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2 border-b border-hairline-soft pb-4">
                  <Label htmlFor={`warehouse-${plan.id}`}>Warehouses</Label>
                  {active && draft ? (
                    <Input
                      id={`warehouse-${plan.id}`}
                      type="number"
                      min={1}
                      value={draft.warehouses}
                      onChange={(event) => setDraft({ ...draft, warehouses: event.target.value })}
                    />
                  ) : (
                    <p className="text-title-md">{plan.maxWarehouses}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2 border-b border-hairline-soft pb-4">
                  <Label htmlFor={`people-${plan.id}`}>People</Label>
                  {active && draft ? (
                    <Input
                      id={`people-${plan.id}`}
                      type="number"
                      min={1}
                      value={draft.users}
                      onChange={(event) => setDraft({ ...draft, users: event.target.value })}
                    />
                  ) : (
                    <p className="text-title-md">{plan.maxUsers}</p>
                  )}
                  <p className="text-body-sm text-muted">Suppliers do not count as users.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-body-sm text-muted">In use by</p>
                  <p className="text-title-md">
                    {count === undefined
                      ? "Not available"
                      : `${count} ${count === 1 ? "company" : "companies"}`}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {users.slice(0, 10).map((company) => (
                      <Avatar key={company.id} name={company.name} className="size-9" />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
      </div>
      {draft ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-primary-soft p-4">
          <div>
            <p className="text-title-sm text-primary-text">You are changing {draft.plan.name}.</p>
            <p className="text-body-sm text-muted">
              New limits apply to every company on this plan.
            </p>
            {error ? (
              <p role="alert" className="text-body-sm text-error-strong">
                {error}
              </p>
            ) : null}
          </div>
          <div className="flex gap-2">
            <BaseButton
              variant="secondary"
              disabled={update.isPending}
              onClick={() => {
                setDraft(null);
                setError("");
              }}
            >
              Cancel
            </BaseButton>
            <BaseButton isLoading={update.isPending} onClick={save}>
              Save {draft.plan.name}
            </BaseButton>
          </div>
        </div>
      ) : null}
    </Panel>
  );
}
