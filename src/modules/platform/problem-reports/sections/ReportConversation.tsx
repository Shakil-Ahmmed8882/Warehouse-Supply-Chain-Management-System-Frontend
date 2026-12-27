"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Panel } from "@/components/Panel";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/formatDate";
import { useCompanies } from "../../companies/services/companies.service.hooks";
import { getPlanName } from "../../companies/company-labels";
import { reportStatusLabels, reportStatusVariants } from "../report-status";
import type { TProblemReport } from "../problem-reports.types";
import { useReportCommand } from "../services/problem-reports.service.hooks";
import { ReportPicture } from "./ReportPicture";

type TReportConversationProps = { report: TProblemReport };

export function ReportConversation(props: TReportConversationProps) {
  const { report } = props;
  const companies = useCompanies({ q: report.company.name, status: "all", plan: "all" });
  const company = companies.data?.pages
    .flatMap((page) => page.data)
    .find((record) => record.id === report.company.id);
  return (
    <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
      <Panel className="flex flex-col gap-4 p-5 sm:p-6">
        <h2 className="text-display-sm">Reported screen</h2>
        {report.message ? <p className="whitespace-pre-wrap">{report.message}</p> : null}
        <ReportPicture report={report} />
      </Panel>
      <Panel className="flex h-fit flex-col gap-3 p-5 sm:p-6">
        <h2 className="text-display-sm">Report details</h2>
        <Badge className="w-fit" variant={reportStatusVariants[report.status]}>
          {reportStatusLabels[report.status]}
        </Badge>
        <dl className="divide-y divide-hairline-soft">
          {[
            { label: "Reported by", value: report.reportedBy.name },
            { label: "Company", value: report.company.name },
            { label: "Page", value: report.pagePath },
            { label: "Sent", value: formatDate(report.createdAt) },
            { label: "Plan", value: company ? getPlanName(company) : "Not available" },
          ].map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 py-3">
              <dt className="text-body-sm text-muted">{fact.label}</dt>
              <dd className="break-words text-title-sm">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel className="flex flex-col gap-4 p-5 sm:p-6 lg:col-span-2">
        <h2 className="text-display-sm">The talk so far</h2>
        {report.replies.length ? (
          <ul className="flex flex-col gap-3">
            {report.replies.map((message) => (
              <li key={message.id} className="rounded-md bg-surface-soft p-4">
                <p className="text-body-sm text-muted">
                  {message.author.name} · {formatDate(message.createdAt)}
                </p>
                <p className="mt-1 whitespace-pre-wrap">{message.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body-sm text-muted">No messages yet.</p>
        )}
        <ReportAnswer report={report} />
      </Panel>
    </div>
  );
}

export function ReportAnswer(props: TReportConversationProps) {
  const { report } = props;
  const { status, reply } = useReportCommand(report.id);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [solving, setSolving] = useState(false);
  const solved = report.status === "CLOSED";
  const busy = status.isPending || reply.isPending;
  function submitReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = text.trim();
    if (!body) return;
    setError("");
    reply.mutate(body, {
      onSuccess: () => {
        setText("");
        toast.success("Reply sent");
      },
      onError: (failure) => setError(failure.message),
    });
  }
  return (
    <>
      <form className="flex flex-col gap-3" onSubmit={submitReply}>
        <Label htmlFor={`report-reply-${report.id}`}>Your answer</Label>
        <Textarea
          id={`report-reply-${report.id}`}
          rows={4}
          value={text}
          placeholder="Write what the user should do next"
          onChange={(event) => setText(event.target.value)}
        />
        {error ? (
          <p role="alert" className="text-body-sm text-error-strong">
            {error}
          </p>
        ) : null}
        <div className="flex flex-wrap justify-end gap-2">
          {report.status === "OPEN" ? (
            <BaseButton
              variant="secondary"
              disabled={busy}
              onClick={() =>
                status.mutate("start", {
                  onSuccess: () => toast.success("Report is in progress"),
                  onError: (failure) => setError(failure.message),
                })
              }
            >
              Start working
            </BaseButton>
          ) : null}
          {!solved ? (
            <BaseButton variant="secondary" disabled={busy} onClick={() => setSolving(true)}>
              Mark as solved
            </BaseButton>
          ) : null}
          <BaseButton type="submit" disabled={busy || !text.trim()} isLoading={reply.isPending}>
            Send answer
          </BaseButton>
        </div>
      </form>
      <MultipageModal open={solving} onOpenChange={setSolving} initialPageId="confirm">
        <MultipageModal.Page id="confirm" title="Mark this problem as solved?">
          <SolveQuestion report={report} />
        </MultipageModal.Page>
        {successErrorModalPages()}
      </MultipageModal>
    </>
  );
}

function SolveQuestion(props: TReportConversationProps) {
  const { report } = props;
  const { close, goTo } = useMultipageModalSelector();
  const { status } = useReportCommand(report.id);
  return (
    <>
      <MultipageModal.Body>
        <p>{report.subject}</p>
        <p className="text-muted">If the user replies to a solved report, it opens again.</p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" disabled={status.isPending} onClick={close}>
          Keep open
        </BaseButton>
        <BaseButton
          isLoading={status.isPending}
          onClick={() =>
            status.mutate("solve", {
              onSuccess: () => goTo(MODAL_KEYS.success, { title: "Problem marked as solved" }),
              onError: (error) => goTo(MODAL_KEYS.error, { message: error.message }),
            })
          }
        >
          Mark as solved
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
