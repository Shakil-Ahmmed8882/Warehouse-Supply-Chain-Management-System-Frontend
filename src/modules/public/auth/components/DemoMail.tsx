"use client";

import { Check, Copy } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Button } from "@/components/ui/button";
import { readDemoMail, subscribeDemoMail } from "../demo-mail";

// The email itself, for a demo without a mailbox: copy its link or open it. Empty everywhere else.
export function DemoMail(props: { email: string }) {
  const { email } = props;
  const mail = useSyncExternalStore(subscribeDemoMail, readDemoMail, () => null);
  const [copiedLink, setCopiedLink] = useState("");

  const copy = (link: string) => {
    navigator.clipboard.writeText(link).then(
      () => setCopiedLink(link),
      () => setCopiedLink(""),
    );
  };

  if (mail?.to.toLowerCase() !== email.toLowerCase()) return null;
  const isCopied = copiedLink === mail.link;

  return (
    <div className="flex flex-col gap-3 rounded-lg bg-surface-soft p-5 text-left">
      <div>
        <p className="text-title-md">{mail.subject}</p>
        <p className="text-body-sm text-muted">
          Shown on the demo only: this is the link from the email.
        </p>
      </div>
      <input
        aria-label="Link from the email"
        readOnly
        value={mail.link}
        onFocus={(event) => event.target.select()}
        className="h-12 w-full truncate rounded-full border border-border-strong bg-canvas px-5 text-body-sm"
      />
      <div className="grid grid-cols-2 gap-3">
        <BaseButton variant="secondary" className="px-3" onClick={() => copy(mail.link)}>
          {isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {isCopied ? "Copied" : "Copy link"}
        </BaseButton>
        <Button asChild variant="secondary" className="px-3">
          <a href={mail.link}>Open link</a>
        </Button>
      </div>
    </div>
  );
}
