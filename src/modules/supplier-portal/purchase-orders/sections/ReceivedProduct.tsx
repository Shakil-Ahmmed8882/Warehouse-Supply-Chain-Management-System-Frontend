import { Check, TriangleAlert, X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPortalOrder } from "../../portal.types";
import { ProductArt } from "../../ProductArt";

// Packs and crosses drawn on one card; the figures above them give the full numbers.
const PACKS_DRAWN = 50;
const CROSSES_DRAWN = 10;

// One product over all deliveries: ordered, taken as good and broken, drawn out.
export function ReceivedProduct(props: { line: TPortalOrder["items"][number] }) {
  const { line } = props;
  const { product, quantityOrdered, quantityGood, quantityDamaged } = line;
  const { name } = product;
  const kind = packKindOf(name);
  const tone = toneOf(name);
  const missing = quantityOrdered - quantityGood;
  const isAllGood = quantityDamaged === 0 && missing <= 0;

  let status = `All ${formatCount(quantityGood)} taken as good`;
  if (quantityDamaged > 0) status = `${formatCount(quantityDamaged)} broken and not taken`;
  else if (missing > 0) status = `${formatCount(missing)} not arrived`;

  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-md p-4 shadow-card">
      <div className="flex items-center gap-3">
        <ProductArt name={name} className="size-11" />
        <h2 className="min-w-0 text-title-md break-words">{name}</h2>
      </div>

      <dl className="grid grid-cols-3 gap-4">
        <Figure label="Ordered" value={quantityOrdered} />
        <Figure label="Good" value={quantityGood} className="text-success" />
        <Figure
          label="Broken"
          value={quantityDamaged}
          className={quantityDamaged > 0 ? "text-error-strong" : undefined}
        />
      </dl>

      <div aria-hidden="true" className="flex flex-wrap items-center gap-1">
        {Array.from({ length: Math.min(quantityGood, PACKS_DRAWN) }, (_, position) => (
          <PackArt key={position} kind={kind} className={cn("size-5", tone.art)} />
        ))}
        <ShowIf condition={quantityGood > PACKS_DRAWN}>
          <span className="text-caption-sm text-muted">
            +{formatCount(quantityGood - PACKS_DRAWN)}
          </span>
        </ShowIf>
        {Array.from({ length: Math.min(quantityDamaged, CROSSES_DRAWN) }, (_, position) => (
          <span
            key={position}
            className="flex size-5 items-center justify-center rounded-xs bg-error-strong text-on-primary"
          >
            <X className="size-3" />
          </span>
        ))}
      </div>

      <p
        className={cn(
          "mt-auto flex items-center gap-2 text-caption-sm",
          isAllGood ? "text-success" : "text-warning",
        )}
      >
        {isAllGood ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <TriangleAlert className="size-4" aria-hidden="true" />
        )}
        {status}
      </p>
    </section>
  );
}

function Figure(props: { label: string; value: number; className?: string }) {
  const { label, value, className } = props;
  return (
    <div>
      <dt className="text-caption-sm text-muted">{label}</dt>
      <dd className={cn("text-fact tabular-nums", className)}>{formatCount(value)}</dd>
    </div>
  );
}
