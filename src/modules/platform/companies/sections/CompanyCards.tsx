import { Avatar } from "@/components/Avatar";
import { Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { formatMoney } from "@/lib/money";
import type { TPlatformPlan } from "../../plans/plans.types";
import { CompanyStatusBadge } from "../CompanyStatusBadge";
import { describeSubscription, getPlanName } from "../company-labels";
import type { TCompany } from "../companies.types";

const grid = "grid gap-4 md:grid-cols-2";

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

type TCompanyCardsProps = {
  companies: TCompany[];
  // Undefined while the plans are not known: the prices are left out.
  plans?: TPlatformPlan[];
  // Suspend or activate was pressed; the section asks first.
  onChangeStatus: (company: TCompany) => void;
};

export function CompanyCards(props: TCompanyCardsProps) {
  const { companies, plans, onChangeStatus } = props;

  return (
    <ul className={grid} aria-label="Companies">
      {companies.map((company) => (
        <li key={company.id} className="min-w-0">
          <CompanyCard
            company={company}
            price={plans?.find((plan) => plan.code === company.plan?.code)?.monthlyPrice}
            onChangeStatus={onChangeStatus}
          />
        </li>
      ))}
    </ul>
  );
}

type TCompanyCardProps = {
  company: TCompany;
  // Monthly price of the plan. Undefined on a trial, or while the plans are not known.
  price?: string;
  onChangeStatus: (company: TCompany) => void;
};

function CompanyCard(props: TCompanyCardProps) {
  const { company, price, onChangeStatus } = props;
  const isSuspended = company.status === "SUSPENDED";
  const note = describeSubscription(company);

  return (
    <Panel className="flex h-full flex-col gap-5 p-5">
      <div className="flex items-start gap-3">
        <Avatar name={company.name} className="size-11" />
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="truncate text-title-md">{company.name}</h2>
          <p className="truncate text-body-sm text-muted">{company.owner.email}</p>
        </div>
        <CompanyStatusBadge status={company.status} />
      </div>

      <div className="flex items-start justify-between gap-4">
        <p className="flex flex-col">
          <span className="text-title-sm">{getPlanName(company)}</span>
          <ShowIf condition={note !== ""}>
            <span className="text-body-sm text-muted">{note}</span>
          </ShowIf>
        </p>
        <ShowIf condition={price !== undefined}>
          <p className="text-right text-title-sm tabular-nums">{formatMoney(price ?? "0")}</p>
        </ShowIf>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Usage
          label="Warehouses"
          used={company.warehousesUsed}
          limit={company.warehousesLimit}
          companyName={company.name}
        />
        <Usage
          label="Users"
          used={company.usersUsed}
          limit={company.usersLimit}
          companyName={company.name}
        />
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline-soft pt-4">
        <span className="text-body-sm text-muted">
          Since {monthFormat.format(new Date(company.createdAt))}
        </span>
        <BaseButton
          size="sm"
          variant={isSuspended ? "primary" : "secondary"}
          aria-label={`${isSuspended ? "Activate" : "Suspend"} ${company.name}`}
          onClick={() => onChangeStatus(company)}
        >
          {isSuspended ? "Activate" : "Suspend"}
        </BaseButton>
      </div>
    </Panel>
  );
}

type TUsageProps = { label: string; used: number; limit: number; companyName: string };

function Usage(props: TUsageProps) {
  const { label, used, limit, companyName } = props;

  return (
    <div className="flex flex-col gap-2">
      <p className="flex items-baseline justify-between gap-2">
        <span className="text-body-sm text-muted">{label}</span>
        <span className="text-title-sm tabular-nums">
          {used} / {limit}
        </span>
      </p>
      <ProgressBar value={used} max={limit} label={`${label} used by ${companyName}`} />
    </div>
  );
}

export function CompanyCardsSkeleton() {
  return (
    <div className={grid} aria-busy="true" aria-label="Loading companies">
      {[0, 1, 2, 3].map((key) => (
        <Panel key={key} className="flex flex-col gap-5 p-5">
          <div className="flex items-center gap-3">
            <Skeleton className="size-11 rounded-full" />
            <Skeleton className="h-10 flex-1" />
          </div>
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-14 w-full" />
        </Panel>
      ))}
    </div>
  );
}
