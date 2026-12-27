import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";

type TProps = { open: boolean; count: number; onConfirm: () => void; onClose: () => void };
export function ConfirmOpeningDialog({ open, count, onConfirm, onClose }: TProps) {
  return (
    <MultipageModal
      open={open}
      onOpenChange={(next) => !next && onClose()}
      initialPageId="question"
    >
      <MultipageModal.Page
        id="question"
        title={`Save ${count} ${count === 1 ? "entry" : "entries"} as Opening?`}
        description="Check the three lists first. Saved demo entries cannot be changed or removed here."
      >
        <Question count={count} onConfirm={onConfirm} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function Question({ count, onConfirm }: { count: number; onConfirm: () => void }) {
  const { goTo, requestClose } = useMultipageModalSelector();
  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-sm text-muted">
          This demo does not write to the warehouse or accounts.
        </p>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Check again
        </BaseButton>
        <BaseButton
          onClick={() => {
            onConfirm();
            goTo(MODAL_KEYS.success, {
              title: `${count} entries saved in the demo`,
              message: "Opening entries are locked on this page only.",
            });
          }}
        >
          Save as Opening
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
