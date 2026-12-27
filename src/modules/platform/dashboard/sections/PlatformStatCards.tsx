import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Panel } from "@/components/Panel";
import type { TPlatformDashboard } from "../platform-dashboard.types";

type TPlatformStatCardsProps = { data: TPlatformDashboard };

export function PlatformStatCards(props: TPlatformStatCardsProps) {
  const { data } = props;
  const { companies, plansInUse, openProblemReports } = data;
  return (
    <Panel className="flex flex-col gap-4 p-5 sm:p-6">
      <h2 className="text-display-sm">All companies today</h2>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <li>
          <StatCard
            label="Companies"
            value={String(companies.total)}
            hint={`${companies.suspended} suspended`}
            href="/platform/companies"
          />
        </li>
        <li>
          <StatCard
            label="On trial"
            value={String(plansInUse.trial)}
            hint="Companies on trial"
            href="/platform/subscriptions"
          />
        </li>
        <li>
          <StatCard
            label="Starter"
            value={String(plansInUse.starter)}
            hint="Companies on Starter"
            href="/platform/plans"
          />
        </li>
        <li>
          <StatCard
            label="Business"
            value={String(plansInUse.business)}
            hint="Companies on Business"
            href="/platform/plans"
          />
        </li>
      </ul>
      {openProblemReports !== undefined ? (
        <div className="rounded-md bg-primary-soft px-4 py-3 text-primary-text">
          <Link href="/platform/problem-reports">{openProblemReports} open problem reports</Link>
        </div>
      ) : null}
    </Panel>
  );
}
