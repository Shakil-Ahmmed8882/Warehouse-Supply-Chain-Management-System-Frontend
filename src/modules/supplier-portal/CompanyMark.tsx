import { cn } from "@/lib/cn";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";

// A buying company as a pink square with its initials; the name stands beside it.
export function CompanyMark(props: { name: string; className?: string }) {
  const { name, className } = props;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary-soft text-caption-sm font-semibold text-primary-text",
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
