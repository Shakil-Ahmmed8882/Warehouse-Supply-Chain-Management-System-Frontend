"use client";

import { LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import { getInitials, roleLabels } from "./workspace-labels";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

// The account at the bottom of the sidebar.
export function UserMenu() {
  const { userName, role } = useWorkspaceSession();
  const signOut = useSignOut();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account of ${userName}`}
        className="flex w-full cursor-pointer items-center gap-2.5 border-t border-hairline-soft px-1 pt-3 text-left"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-micro text-primary-text">
          {getInitials(userName)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-title-sm font-semibold">{userName}</span>
          <span className="block truncate text-caption-sm text-muted">{roleLabels[role]}</span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start">
        <DropdownMenuLabel>
          <span className="block text-caption font-semibold text-ink">{userName}</span>
          {roleLabels[role]}
        </DropdownMenuLabel>
        <DropdownMenuItem disabled={signOut.isPending} onSelect={() => signOut.mutate()}>
          <LogOut className="size-4" aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
