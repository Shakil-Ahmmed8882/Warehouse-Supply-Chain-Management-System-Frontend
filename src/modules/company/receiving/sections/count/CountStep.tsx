import { Check, Minus, Plus, TriangleAlert } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import {
  compareWithOrder,
  getArrived,
  getLineTotals,
  getTotals,
  type TProblem,
} from "../../receiving-calc";
import type { TArrival, TCountPart, TReceivingLine } from "../../receiving.types";
import { ProductMark } from "../ProductMark";
import { BatchFields } from "./BatchFields";
import { DeliveryBanner } from "@/components/art/DeliveryBanner";

// Packs drawn on one card; the rest are written as a number.
const PACKS_DRAWN = 40;

type TCountStepProps = {
  arrival: TArrival;
  parts: TCountPart[];
  today: string;
  problem: TProblem | null;
  // Why the last save failed.
  message: string;
  isSaving: boolean;
  onPartChange: (key: string, patch: Partial<TCountPart>) => void;
  onNext: (controls: ReturnType<typeof useMultipageModalSelector>) => void;
};

// The whole delivery on one page, drawn as it comes off the truck.
export function CountStep(props: TCountStepProps) {
  const { arrival, parts, today, problem, message, isSaving, onPartChange, onNext } = props;
  const controls = useMultipageModalSelector();
  const totals = getTotals(arrival, parts, today);
  const expected = arrival.lines.reduce((sum, line) => sum + line.quantityOutstanding, 0);
  const crate = arrival.lines.flatMap((line) =>
    Array.from({ length: 5 }, () => ({ name: line.product.name })),
  );

  return (
    <>
      <DeliveryBanner
        label="Off the truck"
        figure={totals.arrived}
        total={expected}
        crate={crate}
      />

      <MultipageModal.Body className="gap-4">
        <div className={cn("grid gap-4", parts.length > 1 && "md:grid-cols-2")}>
          {parts.map((part) => {
            const line = arrival.lines.find((row) => row.purchaseOrderItemId === part.itemId);
            if (!line) return null;
            return (
              <CountCard
                key={part.key}
                line={line}
                part={part}
                arrivedOfLine={getLineTotals(parts, line, today).arrived}
                isPartly={arrival.status === "PARTLY_RECEIVED"}
                problem={problem?.partKey === part.key ? problem : null}
                onChange={(patch) => onPartChange(part.key, patch)}
              />
            );
          })}
        </div>
        <FormError message={message} />
      </MultipageModal.Body>
      <MultipageModal.Footer className="sm:justify-end sm:*:flex-none">
        <BaseButton variant="secondary" onClick={controls.close}>
          Save for later
        </BaseButton>
        <BaseButton
          disabled={totals.arrived === 0}
          isLoading={isSaving}
          onClick={() => onNext(controls)}
        >
          Next: check quality
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

type TCountCardProps = {
  line: TReceivingLine;
  part: TCountPart;
  // Arrived pieces of this product over all its batches.
  arrivedOfLine: number;
  isPartly: boolean;
  problem: TProblem | null;
  onChange: (patch: Partial<TCountPart>) => void;
};

function CountCard(props: TCountCardProps) {
  const { line, part, arrivedOfLine, isPartly, problem, onChange } = props;
  const { name, cartonSize, tracksBatch } = line.product;
  const arrived = getArrived(part, line);
  const tone = toneOf(name);
  const compared = compareWithOrder(arrivedOfLine, line, isPartly);
  const expected = formatCount(line.quantityOutstanding);

  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-md p-4 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ProductMark name={name} className="size-11" artClassName="size-7" />
          <div className="min-w-0">
            <h3 className="text-title-sm break-words">{name}</h3>
            <p className="text-caption-sm text-muted">
              {expected} {isPartly ? "still expected" : "ordered"}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <ShowIf condition={cartonSize > 1}>
            <Stepper
              label={`Cartons of ${cartonSize}, ${name}`}
              unit="cartons"
              value={part.cartons}
              onChange={(cartons) => onChange({ cartons })}
            />
          </ShowIf>
          <Stepper
            label={`Pieces that came, ${name}`}
            unit={cartonSize > 1 ? "loose" : undefined}
            value={part.pieces}
            onChange={(pieces) => onChange({ pieces })}
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex min-h-7 flex-wrap items-end gap-1 border-b border-hairline-soft pb-1"
      >
        {Array.from({ length: Math.min(arrived, PACKS_DRAWN) }, (_, position) => (
          <PackArt key={position} kind={packKindOf(name)} className={cn("size-4", tone.art)} />
        ))}
        <ShowIf condition={arrived > PACKS_DRAWN}>
          <span className="text-caption-sm text-muted">+{formatCount(arrived - PACKS_DRAWN)}</span>
        </ShowIf>
      </div>

      <ShowIf condition={arrivedOfLine > 0}>
        <p
          className={cn(
            "flex items-center gap-2 text-caption-sm",
            compared.isSame ? "text-success" : "text-warning",
          )}
        >
          {compared.isSame ? (
            <Check className="size-4" aria-hidden="true" />
          ) : (
            <TriangleAlert className="size-4" aria-hidden="true" />
          )}
          {compared.text}
        </p>
      </ShowIf>
      <ShowIf condition={problem?.field === "count"}>
        <p role="alert" className="text-body-sm text-error-strong">
          {problem?.message}
        </p>
      </ShowIf>
      <ShowIf condition={tracksBatch}>
        <BatchFields part={part} problem={problem} onChange={onChange} />
      </ShowIf>
    </section>
  );
}

type TStepperProps = {
  label: string;
  unit?: string;
  value: string;
  onChange: (value: string) => void;
};

// Tap for one more or one less, or type the number.
function Stepper(props: TStepperProps) {
  const { label, unit, value, onChange } = props;
  const count = Number(value) || 0;
  const step =
    "flex size-9 cursor-pointer items-center justify-center rounded-full bg-surface-strong disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex items-center gap-2">
      {unit ? <span className="text-caption-sm text-muted">{unit}</span> : null}
      <div className="flex items-center gap-1 rounded-full border border-hairline p-1">
        <button
          type="button"
          aria-label={`One less: ${label}`}
          disabled={count === 0}
          onClick={() => onChange(String(count - 1))}
          className={step}
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <input
          aria-label={label}
          inputMode="numeric"
          placeholder="0"
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, 6))}
          className="w-14 bg-transparent text-center text-title-md tabular-nums outline-none"
        />
        <button
          type="button"
          aria-label={`One more: ${label}`}
          onClick={() => onChange(String(count + 1))}
          className={step}
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
