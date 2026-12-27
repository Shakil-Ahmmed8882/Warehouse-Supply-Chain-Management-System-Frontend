"use client";

import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatDate } from "@/lib/formatDate";
import { CompanyStatusBadge } from "../CompanyStatusBadge";
import { describeSubscription, getPlanName } from "../company-labels";
import type { TCompany } from "../companies.types";
import { CompanyHouse } from "./CompanyHouse";

type TCompanyDetailDrawerProps = {
  company?: TCompany;
  onClose: () => void;
  onChangeStatus: (company: TCompany) => void;
};

export function CompanyDetailDrawer(props: TCompanyDetailDrawerProps) {
  const { company, onClose, onChangeStatus } = props;
  if (!company) return null;
  const facts = [
    { label: "Owner", value: company.owner.name },
    { label: "Email", value: company.owner.email },
    { label: "Joined", value: formatDate(company.createdAt) },
    { label: "Plan", value: getPlanName(company) },
    { label: "Warehouses", value: `${company.warehousesUsed} of ${company.warehousesLimit}` },
    { label: "People", value: `${company.usersUsed} of ${company.usersLimit}` },
  ];
  return (
    <Drawer open onOpenChange={(open) => !open && onClose()} initialPageId="company">
      <Drawer.Page id="company" title={company.name} description={describeSubscription(company)}>
        <Drawer.Body>
          <div className="rounded-md bg-primary-soft p-4">
            <CompanyHouse
              warehouses={company.warehousesUsed}
              suspended={company.status === "SUSPENDED"}
            />
            <CompanyStatusBadge status={company.status} />
          </div>
          <dl className="divide-y divide-hairline-soft">
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-2 gap-4 py-3">
                <dt className="text-body-sm text-muted">{fact.label}</dt>
                <dd className="break-words text-title-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Drawer.Body>
        <Drawer.Footer>
          <BaseButton variant="secondary" onClick={onClose}>
            Close
          </BaseButton>
          <BaseButton onClick={() => onChangeStatus(company)}>
            {company.status === "SUSPENDED" ? "Open again" : "Suspend"}
          </BaseButton>
        </Drawer.Footer>
      </Drawer.Page>
    </Drawer>
  );
}
