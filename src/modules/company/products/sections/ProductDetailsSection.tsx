"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ProductTile } from "@/components/art/ProductTile";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toFieldErrors } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney, multiplyMoney } from "@/lib/money";
import {
  daysUntil,
  getPickOrder,
  movementLabels,
} from "@/modules/company/inventory/inventory-calc";
import type { TInventoryProduct, TMovement } from "@/modules/company/inventory/inventory.types";
import { getStockLevel } from "../product-stock";
import { useUpdateProduct } from "../services/products.service.hooks";
import type { TProductDetail, TProductFormValues } from "../products.types";
import { BatchBlockDialog } from "./BatchBlockDialog";
import { ProductFormDialog } from "./ProductFormDialog";

type TProductDetailsSectionProps = {
  product: TProductDetail;
  stock: TInventoryProduct;
  recentMovements: TMovement[];
  companySlug: string;
  // The owner and managers can edit the product and block batches.
  canManage: boolean;
};

const stockLabels = { ok: "In stock", low: "Low stock", out: "Out of stock" } as const;

export function ProductDetailsSection(props: TProductDetailsSectionProps) {
  const { product, stock, recentMovements, companySlug, canManage } = props;
  const [isEditing, setIsEditing] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [blockTarget, setBlockTarget] = useState<{
    batchId: string;
    batchNumber: string;
    blocked: boolean;
  } | null>(null);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const update = useUpdateProduct(product.id);
  const base = `/workspace/${companySlug}`;

  const { onHand, reserved, available, quarantined } = product.stock;
  const level = getStockLevel(product);
  const locations = stock.warehouses.flatMap((entry) =>
    entry.locations.map((location) => ({ ...location, warehouse: entry.warehouse })),
  );
  const batches = getPickOrder(locations, today).map(({ location, position }) => ({
    row: location,
    position,
  }));

  const handleSave = (values: TProductFormValues) => {
    update.mutate(values, {
      onSuccess: () => {
        toast.success("Product updated", { description: values.name });
        setIsEditing(false);
        setServerErrors({});
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-md bg-canvas p-5 shadow-card lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{product.name}</h1>
            {!product.isActive ? (
              <Badge variant="outline">Inactive</Badge>
            ) : (
              <Badge variant={level === "ok" ? "neutral" : "error"}>{stockLabels[level]}</Badge>
            )}
            {product.tracksBatch && <Badge variant="outline">Tracks expiry</Badge>}
          </div>
          <p className="text-body-sm text-muted">
            {product.sku} · carton of {formatCount(product.cartonSize)} · selling price{" "}
            {formatMoney(product.sellingPrice)}
            {product.buyingPrice ? `, buying price ${formatMoney(product.buyingPrice)}` : ""}
          </p>
          {product.description && <p className="text-body-sm text-muted">{product.description}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {canManage && (
            <Button variant="secondary" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
          )}
          <Button variant="secondary" asChild>
            <Link href={`${base}/stock-adjustments`}>Count shelf</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href={`${base}/transfers`}>Transfer</Link>
          </Button>
          <Button asChild>
            <Link href={`${base}/purchase-orders`}>Create draft PO</Link>
          </Button>
        </div>
      </div>

      <Panel className="overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-4 px-5 pt-5">
            <div className="pb-3">
              <p className="font-semibold">Available to sell</p>
              <p className="text-display-xl">
                {formatCount(available)}{" "}
                <span className="text-title-sm">of {formatCount(onHand)} pieces on hand</span>
              </p>
            </div>
            <ProductTile
              name={product.name}
              category={product.category?.name}
              className="size-28"
            />
          </div>
          <div className="road h-4" />
        </div>
        <dl className="grid gap-4 p-5 sm:grid-cols-3">
          {[
            ["Reserved", formatCount(reserved)],
            ["Quarantine", formatCount(quarantined)],
            [
              "Stock value",
              product.buyingPrice
                ? formatMoney(multiplyMoney(product.buyingPrice, onHand))
                : "Not shown",
            ],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-body-sm text-muted">{label}</dt>
              <dd className="text-display-lg">{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel className="space-y-4 p-5">
        <h2 className="text-title-md">Stock over time</h2>
        <p className="text-body-sm text-muted">
          Net change from recent recorded movements. Full historic balances are not available.
        </p>
        {recentMovements.length ? (
          <MovementChart movements={recentMovements} />
        ) : (
          <p className="text-body-sm text-muted">No recent movements to draw.</p>
        )}
      </Panel>

      <section className="flex flex-col gap-3 rounded-md bg-canvas p-4 shadow-card">
        <h2 className="text-title-md">By warehouse</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Warehouse</TableHead>
                <TableHead className="text-right">On hand</TableHead>
                <TableHead className="text-right">Reserved</TableHead>
                <TableHead className="text-right">Available</TableHead>
                <TableHead className="text-right">Quarantine</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stock.warehouses.map((entry) => (
                <TableRow key={entry.warehouse.id}>
                  <TableCell>{entry.warehouse.name}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.onHand)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.reserved)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.available)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(entry.quarantined)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-md bg-canvas p-4 shadow-card">
        <h2 className="text-title-md">Where it is</h2>
        <div className="rounded-md border border-hairline bg-canvas">
          {batches.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No shelf detail for this product yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch</TableHead>
                  <TableHead>Warehouse · shelf</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Pieces</TableHead>
                  <TableHead>Pick order</TableHead>
                  {canManage && (
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {batches.map(({ row, position }) => {
                  const isBlocked = row.batch?.status === "BLOCKED";
                  return (
                    <TableRow key={row.stockBalanceId}>
                      <TableCell>{row.batch?.batchNumber ?? "No batch"}</TableCell>
                      <TableCell>
                        {row.warehouse.name} · {row.shelf.code}
                      </TableCell>
                      <TableCell>
                        {row.batch?.expiryDate ? formatDate(row.batch.expiryDate) : "—"}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCount(row.onHand)}
                      </TableCell>
                      <TableCell>
                        <PickBadge
                          position={position}
                          blocked={isBlocked}
                          expiry={row.batch?.expiryDate ?? null}
                          today={today}
                        />
                      </TableCell>
                      {canManage && (
                        <TableCell className="text-right">
                          {row.batch && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() =>
                                setBlockTarget({
                                  batchId: row.batch!.id,
                                  batchNumber: row.batch!.batchNumber,
                                  blocked: !isBlocked,
                                })
                              }
                            >
                              {isBlocked ? "Unblock" : "Block"}
                            </Button>
                          )}
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-md bg-canvas p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-title-md">Recent movements</h2>
          <Link
            href={`${base}/inventory/movements?q=${encodeURIComponent(product.name)}`}
            className="flex items-center gap-1 text-body-sm text-muted hover:text-ink"
          >
            Full ledger
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="rounded-md border border-hairline bg-canvas">
          {recentMovements.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No movements recorded yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>When</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead className="text-right">Change</TableHead>
                  <TableHead>By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentMovements.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell>{formatDate(movement.createdAt.slice(0, 10))}</TableCell>
                    <TableCell>{movementLabels[movement.movementType]}</TableCell>
                    <TableCell>{movement.referenceNumber ?? "—"}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {movement.quantityDelta > 0 ? "+" : "−"}
                      {formatCount(Math.abs(movement.quantityDelta))}
                    </TableCell>
                    <TableCell>{movement.createdBy?.name ?? "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </section>

      <ProductFormDialog
        open={isEditing}
        product={product}
        saving={update.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={() => {
          setIsEditing(false);
          setServerErrors({});
        }}
      />
      <BatchBlockDialog target={blockTarget} onClose={() => setBlockTarget(null)} />
    </div>
  );
}

type TPickBadgeProps = {
  position: number;
  blocked: boolean;
  expiry: string | null;
  today: string;
};

function PickBadge(props: TPickBadgeProps) {
  const { position, blocked, expiry, today } = props;
  if (blocked) return <Badge variant="error">Blocked</Badge>;
  if (expiry && daysUntil(expiry, today) < 0) return <Badge variant="error">Expired</Badge>;
  if (position === 1) return <Badge variant="primary">Ships first</Badge>;
  return <Badge variant="neutral">{`#${position}`}</Badge>;
}

function MovementChart({ movements }: { movements: TMovement[] }) {
  const days = new Map<string, number>();
  for (const movement of movements) {
    const day = movement.createdAt.slice(0, 10);
    days.set(day, (days.get(day) ?? 0) + movement.quantityDelta);
  }
  const entries = [...days.entries()].sort(([a], [b]) => a.localeCompare(b));
  const max = Math.max(1, ...entries.map(([, value]) => Math.abs(value)));
  return (
    <div className="flex flex-col gap-3">
      {entries.map(([day, value]) => (
        <div
          key={day}
          className="grid grid-cols-[6rem_minmax(0,1fr)_4rem] items-center gap-2 text-body-sm sm:gap-4"
        >
          <span>{formatDate(day)}</span>
          <div className="flex h-7 items-center rounded-sm bg-surface-soft">
            <div className="flex w-1/2 justify-end border-r border-hairline">
              <span
                className="h-5 rounded-l-sm bg-error-soft"
                style={{ width: value < 0 ? `${(Math.abs(value) / max) * 100}%` : 0 }}
              />
            </div>
            <div className="w-1/2">
              <div
                className={cn("h-5 rounded-r-sm", value > 0 && "bg-success")}
                style={{ width: value > 0 ? `${(value / max) * 100}%` : 0 }}
              />
            </div>
          </div>
          <strong className="text-right tabular-nums">
            {value > 0 ? "+" : ""}
            {value}
          </strong>
        </div>
      ))}
    </div>
  );
}
