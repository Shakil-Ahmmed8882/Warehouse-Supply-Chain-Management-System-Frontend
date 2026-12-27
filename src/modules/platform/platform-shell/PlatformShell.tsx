import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { MobileNavSheet } from "@/components/navigation/MobileNavSheet";
import { Badge } from "@/components/ui/badge";
import { PlatformLogOutButton } from "./PlatformLogOutButton";
import { PlatformTopNav } from "./PlatformTopNav";

type TPlatformShellProps = {
  children: ReactNode;
};

// One top bar with the nav links, as in docs/design SuperAdmin. The platform has no sidebar.
export function PlatformShell(props: TPlatformShellProps) {
  const { children } = props;

  return (
    <div className="flex min-h-svh flex-col bg-surface-soft">
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-hairline bg-canvas px-4 sm:px-6 lg:px-8">
        <MobileNavSheet title="Platform menu">
          <PlatformTopNav layout="stacked" />
          <PlatformLogOutButton className="mt-4 w-full" />
        </MobileNavSheet>
        <div className="flex items-center gap-3">
          <Logo />
          <Badge variant="primary">Platform admin</Badge>
        </div>
        <div className="ml-2 hidden min-w-0 flex-1 overflow-x-auto lg:block">
          <PlatformTopNav />
        </div>
        <PlatformLogOutButton className="ml-auto hidden lg:inline-flex" />
      </header>
      <main className="mx-auto w-full max-w-page flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
