import { ArrowRight } from "lucide-react";
import { ProductTile } from "@/components/art/ProductTile";
import { Link } from "@/components/navigation/Link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { cn } from "@/lib/cn";
import { getReferencePath, movementLabels } from "../../inventory-calc";
import type { TMovement } from "../../inventory.types";

function locationLabel(m: TMovement) {
  const shelf =
    m.shelf.type === "RECEIVING"
      ? "Receiving area"
      : m.shelf.type === "QUARANTINE"
        ? "Quarantine"
        : `Shelf ${m.shelf.code}`;
  return `${m.warehouse.name}, ${shelf}`;
}
export function StockMovementsTable({
  movements,
  companySlug,
}: {
  movements: TMovement[];
  companySlug: string;
}) {
  const base = `/workspace/${companySlug}`;
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>When</TableHead>
          <TableHead>Product</TableHead>
          <TableHead>From</TableHead>
          <TableHead className="text-center">Pieces</TableHead>
          <TableHead>To</TableHead>
          <TableHead>By</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {movements.map((m) => {
          const path = getReferencePath(m.referenceType, m.referenceId);
          const location = locationLabel(m);
          const reference =
            m.referenceNumber ??
            (m.referenceType?.replaceAll("_", " ").toLowerCase() || "Not recorded");
          const other =
            m.movementType === "PUTAWAY" || m.movementType === "RELOCATE"
              ? "Other location not returned"
              : reference;
          const from = m.quantityDelta > 0 ? other : location;
          const to = m.quantityDelta > 0 ? location : other;
          const endpoint = (label: string, isReference: boolean) =>
            isReference && path ? (
              <Link
                href={`${base}/${path}`}
                className="font-semibold text-primary-text hover:underline"
              >
                {label}
              </Link>
            ) : (
              <span className="font-semibold">{label}</span>
            );
          const tone =
            m.movementType === "PUTAWAY" || m.movementType === "RELOCATE"
              ? "text-pack-blue"
              : m.quantityDelta > 0
                ? "text-success"
                : "text-warning";
          return (
            <TableRow key={m.id}>
              <TableCell className="text-caption-sm text-muted">
                {formatMoment(m.createdAt)}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <ProductTile name={m.product.name} className="size-10" />
                  <div>
                    <Link
                      href={`${base}/inventory/${m.product.id}`}
                      className="font-semibold hover:underline"
                    >
                      {m.product.name}
                    </Link>
                    <p className="text-caption-sm text-muted">
                      {m.batch?.batchNumber ?? "No batch"}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>{endpoint(from, m.quantityDelta > 0 && other === reference)}</TableCell>
              <TableCell className="min-w-32">
                <div
                  className={cn(
                    "flex flex-col items-center gap-1 text-center text-caption-sm",
                    tone,
                  )}
                >
                  <span>
                    {movementLabels[m.movementType]},{" "}
                    <strong>
                      {m.quantityDelta > 0 ? "+" : "−"}
                      {formatCount(Math.abs(m.quantityDelta))}
                    </strong>
                  </span>
                  <div className="flex w-full items-center">
                    <span className="h-px flex-1 bg-current" />
                    <ArrowRight className="size-4 shrink-0" />
                  </div>
                </div>
              </TableCell>
              <TableCell>{endpoint(to, m.quantityDelta <= 0 && other === reference)}</TableCell>
              <TableCell>{m.createdBy?.name ?? "Not recorded"}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
