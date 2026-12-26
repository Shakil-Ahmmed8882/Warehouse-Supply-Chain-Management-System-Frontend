import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TCompany } from "../companies.types";

type TStatusChangeDialogProps = {
  company: TCompany | null;
  onCancel: () => void;
  onConfirm: (company: TCompany) => void;
};

export function StatusChangeDialog(props: TStatusChangeDialogProps) {
  const { company, onCancel, onConfirm } = props;
  const isSuspended = company?.status === "SUSPENDED";

  return (
    <Dialog open={company !== null} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent>
        {company && (
          <>
            <DialogHeader>
              <DialogTitle>
                {isSuspended ? "Activate" : "Suspend"} {company.name}?
              </DialogTitle>
              <DialogDescription>
                {isSuspended
                  ? "The users of this company can open their workspace again."
                  : "The users of this company cannot open their workspace until you activate it again. Their records stay safe."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <BaseButton variant="secondary" onClick={onCancel}>
                Cancel
              </BaseButton>
              <BaseButton onClick={() => onConfirm(company)}>
                {isSuspended ? "Activate" : "Suspend"}
              </BaseButton>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
