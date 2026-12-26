import type { ReactNode } from "react";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatWholeMoney } from "@/lib/money";

type TBoardPanelProps = {
  title: string;
  // Beside the title. Pink only when the number asks for work.
  count?: number;
  isCountUrgent?: boolean;
  // At the right of the title: a link or a few words.
  aside?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
};

// One panel of the dashboard: a strong title, the content, and the key with the total under it.
export function BoardPanel(props: TBoardPanelProps) {
  const { title, count = 0, isCountUrgent = false, aside, footer, className, children } = props;

  return (
    <Panel className={cn("flex flex-col overflow-hidden", className)}>
      <header className="flex min-h-18 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 py-4">
        <h2 className="flex items-center gap-2.5 text-board">
          {title}
          <ShowIf condition={count > 0}>
            <span
              className={cn(
                "flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-caption-sm font-semibold tracking-normal tabular-nums",
                isCountUrgent
                  ? "bg-picture-pink text-primary-text"
                  : "border border-border-strong text-ink",
              )}
            >
              {count}
            </span>
          </ShowIf>
        </h2>
        {aside}
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
      <ShowIf condition={footer !== undefined}>
        <footer className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 border-t border-hairline-soft px-5 py-2.5 text-caption-sm text-muted">
          {footer}
        </footer>
      </ShowIf>
    </Panel>
  );
}

type TBoardKeyProps = {
  // What the ink part means, and the pink part.
  fine: string;
  urgent: string;
  // The total, at the right.
  total: string;
};

export function BoardKey(props: TBoardKeyProps) {
  const { fine, urgent, total } = props;
  return (
    <>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-xs bg-ink" />
        {fine}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-xs bg-primary" />
        {urgent}
      </span>
      <span className="ml-auto font-medium whitespace-nowrap text-ink tabular-nums">
        BDT <b className="text-title-md font-bold">{formatWholeMoney(total)}</b>
      </span>
    </>
  );
}
