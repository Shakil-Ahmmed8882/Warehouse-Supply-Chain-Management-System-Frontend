"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  usePlatformSettings,
  useUpdatePlatformSettings,
} from "../plans/services/plans.service.hooks";
import type { TPlatformSettings } from "../plans/plans.types";
import { useHealth } from "./services/system-health.service.hooks";
import { SystemHealthCard } from "./SystemHealthCard";

export function SystemHomeLayout() {
  const health = useHealth();
  const settings = usePlatformSettings();
  const checks = health.data;
  const operational = checks?.length && checks.every((check) => check.status === "OPERATIONAL");
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="System health"
        description="Check the services and settings that apply to all companies."
        actions={
          <BaseButton
            variant="secondary"
            isLoading={health.isFetching}
            onClick={() => health.refetch()}
          >
            Check again
          </BaseButton>
        }
      />
      {health.isError ? (
        <Panel className="p-5">
          <ErrorState error={health.error} onRetry={() => health.refetch()} />
        </Panel>
      ) : health.isPending ? (
        <Panel className="p-5">
          <Skeleton className="h-32" />
        </Panel>
      ) : (
        <Panel
          className={
            operational
              ? "flex items-center gap-4 bg-success-soft p-6 text-success"
              : "flex items-center gap-4 bg-primary-soft p-6 text-primary-text"
          }
        >
          {operational ? (
            <CheckCircle2 className="size-12 shrink-0" />
          ) : (
            <CircleAlert className="size-12 shrink-0" />
          )}
          <div>
            <h2 className="text-display-lg font-semibold">
              {operational ? "StockFlow works" : "Some services need attention"}
            </h2>
            <p>
              {operational
                ? "All listed services are responding."
                : "Check the service results below."}
            </p>
          </div>
        </Panel>
      )}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel className="flex flex-col gap-4 p-6">
          <h2 className="text-display-sm">Settings for all companies</h2>
          {settings.isError ? (
            <ErrorState error={settings.error} onRetry={() => settings.refetch()} />
          ) : settings.data ? (
            <SettingsForm
              key={`${settings.data.aiDailyTypedLimit}-${settings.data.trialDays}`}
              settings={settings.data}
            />
          ) : (
            <Skeleton className="h-36" />
          )}
        </Panel>
        <SystemHealthCard checks={checks} />
      </div>
    </div>
  );
}

function SettingsForm(props: { settings: TPlatformSettings }) {
  const { settings } = props;
  const [limit, setLimit] = useState(String(settings.aiDailyTypedLimit));
  const [days, setDays] = useState(String(settings.trialDays));
  const [error, setError] = useState("");
  const update = useUpdatePlatformSettings();
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const daily = Number(limit);
        const trial = Number(days);
        if (!Number.isInteger(daily) || daily < 1 || !Number.isInteger(trial) || trial < 1) {
          setError("Enter whole numbers of at least one.");
          return;
        }
        setError("");
        update.mutate(
          { aiDailyTypedLimit: daily, trialDays: trial },
          {
            onSuccess: () => toast.success("Settings saved"),
            onError: (failure) => setError(failure.message),
          },
        );
      }}
    >
      <Label htmlFor="assistant-limit">Typed questions per company per day</Label>
      <Input
        id="assistant-limit"
        type="number"
        min={1}
        value={limit}
        onChange={(event) => setLimit(event.target.value)}
      />
      <Label htmlFor="trial-length">Trial length in days</Label>
      <Input
        id="trial-length"
        type="number"
        min={1}
        value={days}
        onChange={(event) => setDays(event.target.value)}
      />
      <p className="text-body-sm text-muted">Trial length applies to new companies.</p>
      {error ? (
        <p role="alert" className="text-error-strong">
          {error}
        </p>
      ) : null}
      <div className="flex justify-end">
        <BaseButton type="submit" isLoading={update.isPending}>
          Save
        </BaseButton>
      </div>
    </form>
  );
}
