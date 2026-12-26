import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatCard } from "@/components/StatCard";
import { cn } from "@/lib/cn";
import type { TPlatformDashboard } from "../platform-dashboard.types";

type TPlatformStatCardsProps = {
  data: TPlatformDashboard;
};

export function PlatformStatCards(props: TPlatformStatCardsProps) {
  const { data } = props;
  const { companies, plansInUse, openProblemReports, health } = data;
  const hasReports = openProblemReports !== undefined;
  const hasHealth = health !== undefined;
  const issues = health?.filter((check) => check.status !== "OPERATIONAL").length ?? 0;

  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", (hasReports || hasHealth) && "xl:grid-cols-4")}>
      <li>
        <StatCard
          label="Companies"
          value={String(companies.total)}
          hint={`${companies.active} active, ${companies.suspended} suspended`}
          href="/platform/companies"
        />
      </li>
      <li>
        <StatCard
          label="Plans in use"
          value={String(plansInUse.starter + plansInUse.business)}
          hint={`Starter ${plansInUse.starter}, Business ${plansInUse.business}, trial ${plansInUse.trial}`}
          href="/platform/plans"
        />
      </li>
      <ShowIf condition={hasReports}>
        <li>
          <StatCard
            label="Open problem reports"
            value={String(openProblemReports)}
            hint="Waiting for an answer"
            isProblem={(openProblemReports ?? 0) > 0}
          />
        </li>
      </ShowIf>
      <ShowIf condition={hasHealth}>
        <li>
          <StatCard
            label="System health"
            value={issues === 0 ? "All good" : `${issues} issue`}
            hint={issues === 0 ? "Every service is running" : "A service needs attention"}
            isProblem={issues > 0}
          />
        </li>
      </ShowIf>
    </ul>
  );
}
