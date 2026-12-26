"use client";

import { Search, Users } from "lucide-react";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/cn";
import { DEMO_PASSWORD, demoAccounts, type TDemoAccount } from "./demo-accounts";

type TDemoLoginPanelProps = {
  onSelect: (email: string, password: string) => void;
};

// The round button in the bottom right corner of the login page. Choosing a role fills the form.
export function DemoLoginPanel(props: TDemoLoginPanelProps) {
  const { onSelect } = props;
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const wanted = query.trim().toLowerCase();
  const accounts = demoAccounts.filter((account) =>
    `${account.label} ${account.email}`.toLowerCase().includes(wanted),
  );

  const choose = (account: TDemoAccount) => {
    onSelect(account.email, DEMO_PASSWORD);
    setOpen(false);
    setQuery("");
  };

  return (
    <Popover open={isOpen} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <BaseButton
          size="icon"
          aria-label="Demo logins"
          className="fixed right-6 bottom-6 z-40 size-12 shadow-float"
        >
          <Users aria-hidden="true" />
        </BaseButton>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" className="w-80">
        <p className="px-3 py-2 text-caption text-muted">Demo logins</p>
        <label className="relative mb-2 block px-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by role"
            aria-label="Search by role"
            className="h-10 w-full rounded-full border border-hairline bg-canvas pr-3 pl-9 text-body-sm outline-none focus:border-ink"
          />
        </label>
        <NoResultFoundWrapper
          data={accounts}
          fallback={<p className="px-3 py-4 text-center text-body-sm text-muted">No login found</p>}
        >
          <ul className="flex flex-col gap-1">
            {accounts.map((account) => (
              <li key={account.email}>
                <BaseButton
                  variant="ghost"
                  onClick={() => choose(account)}
                  className="h-auto w-full justify-start gap-3 rounded-sm px-3 py-2.5 text-left"
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full text-caption",
                      account.badge,
                    )}
                    aria-hidden="true"
                  >
                    {account.initials}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-body-sm font-medium">{account.label}</span>
                    <span className="truncate text-caption text-muted">{account.email}</span>
                    <span className="truncate text-caption text-muted">{account.hint}</span>
                  </span>
                </BaseButton>
              </li>
            ))}
          </ul>
        </NoResultFoundWrapper>
      </PopoverContent>
    </Popover>
  );
}
