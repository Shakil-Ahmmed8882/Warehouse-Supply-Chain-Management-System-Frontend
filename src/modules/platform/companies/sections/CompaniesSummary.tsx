import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatCard } from "@/components/StatCard";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, formatMoney, multiplyMoney } from "@/lib/money";
import type { TPlatformDashboard } from "../../dashboard/platform-dashboard.types";
import type { TPlatformPlan } from "../../plans/plans.types";

type TCompaniesSummaryProps = {
  dashboard: TPlatformDashboard;
  // Undefined when the backend has no plans route: the plan value is left out.
  plans?: TPlatformPlan[];
};

export function CompaniesSummary(props: TCompaniesSummaryProps) {
  const { dashboard, plans } = props;
  const { companies, plansInUse, openProblemReports } = dashboard;
  const hasReports = openProblemReports !== undefined;
  const hasPlans = plans !== undefined;
  const price = (code: string) => plans?.find((plan) => plan.code === code)?.monthlyPrice ?? "0";
  const planValue = addMoney(
    multiplyMoney(price("STARTER"), plansInUse.starter),
    multiplyMoney(price("BUSINESS"), plansInUse.business),
  );

  return (
    <ul
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        hasPlans && "xl:grid-cols-3",
        hasPlans && hasReports && "xl:grid-cols-4",
      )}
    >
      <li>
        <StatCard
          label="Active companies"
          value={formatCount(companies.active)}
          hint={`${companies.total} in total`}
        />
      </li>
      <ShowIf condition={hasPlans}>
        <li>
          <StatCard
            label="Plan value a month"
            value={formatMoney(planValue)}
            hint="Test mode, nothing charged"
          />
        </li>
      </ShowIf>
      <li>
        <StatCard
          label="Companies on trial"
          value={formatCount(plansInUse.trial)}
          hint="No plan chosen yet"
        />
      </li>
      <ShowIf condition={hasReports}>
        <li>
          <StatCard
            label="Open problem reports"
            value={formatCount(openProblemReports ?? 0)}
            hint="Waiting for an answer"
            isProblem={(openProblemReports ?? 0) > 0}
          />
        </li>
      </ShowIf>
    </ul>
  );
}
