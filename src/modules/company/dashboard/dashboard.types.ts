import { z } from "zod";
import { moneySchema } from "@/types/api/common";
import { movementSchema } from "../inventory/inventory.types";
import { salesOrderRowSchema } from "../sales-orders/sales-orders.types";

// `GET /dashboard` for the owner and the manager. The manager's figures are for the warehouses
// they manage; `supplierDue` is only for the owner.
export const managementDashboardSchema = z.object({
  dataAsOf: z.string(),
  stockValue: moneySchema,
  shopDue: moneySchema,
  supplierDue: moneySchema.nullable(),
  counts: z.object({
    purchaseOrdersWaitingForApproval: z.number(),
    salesOrdersPending: z.number(),
    outForDelivery: z.number(),
    lateArrivals: z.number(),
    lowStock: z.number(),
    countsToApprove: z.number(),
    batchesExpiringSoon: z.number(),
    batchesExpired: z.number(),
  }),
  stockFlow: z.array(
    z.object({ date: z.string(), piecesReceived: z.number(), piecesShipped: z.number() }),
  ),
  salesLast30Days: moneySchema,
  warehouses: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      code: z.string(),
      shelvesTotal: z.number(),
      shelvesUsed: z.number(),
      stockValue: moneySchema,
    }),
  ),
  recentMovements: z.array(movementSchema),
});
export type TManagementDashboard = z.infer<typeof managementDashboardSchema>;

const productNameSchema = z.object({ name: z.string(), category: z.string().nullable() });
const partySchema = z.object({ id: z.string(), name: z.string() });

// `GET /dashboard/board` for the owner and the manager: what the panels under the figures draw. The
// lists are short; every total covers all rows.
export const dashboardBoardSchema = z.object({
  // How many days back the orders per supplier and per shop go.
  days: z.number(),
  stockByProduct: z.array(
    z.object({
      product: productNameSchema.extend({ id: z.string() }),
      onHand: z.number(),
      value: moneySchema,
      isLow: z.boolean(),
    }),
  ),
  lowProducts: z.array(productNameSchema.extend({ id: z.string(), onHand: z.number() })),
  nextExpiryDate: z.string().nullable(),
  pendingAmount: moneySchema,
  // `waiting` is the part nobody has approved or confirmed yet.
  ordersBySupplier: z.object({
    total: moneySchema,
    waiting: moneySchema,
    items: z.array(
      z.object({
        supplier: partySchema,
        total: moneySchema,
        waiting: moneySchema,
        products: z.array(productNameSchema),
      }),
    ),
  }),
  ordersByShop: z.object({
    total: moneySchema,
    waiting: moneySchema,
    items: z.array(z.object({ shop: partySchema, total: moneySchema, waiting: moneySchema })),
  }),
  openShopOrders: z.object({
    total: z.number(),
    items: z.array(
      z.object({
        id: z.string(),
        soNumber: z.string(),
        status: z.enum(["PENDING", "CONFIRMED", "PICKING", "PACKED", "OUT_FOR_DELIVERY"]),
        shop: partySchema.extend({ area: z.string().nullable() }),
        totalAmount: moneySchema,
        pieces: z.number(),
        lineCount: z.number(),
        products: z.array(productNameSchema),
      }),
    ),
  }),
  waiting: z.object({
    total: z.number(),
    // How many of each kind, over all rows.
    counts: z.object({
      approvals: z.number(),
      confirmations: z.number(),
      arrivals: z.number(),
      unanswered: z.number(),
    }),
    items: z.array(
      z.object({
        kind: z.enum(["APPROVE_PURCHASE", "CONFIRM_SALE", "RECEIVE_GOODS", "SUPPLIER_ANSWER"]),
        id: z.string(),
        number: z.string(),
        party: z.string(),
        totalAmount: moneySchema,
        dueDate: z.string().nullable(),
        product: productNameSchema.nullable(),
      }),
    ),
  }),
});
export type TDashboardBoard = z.infer<typeof dashboardBoardSchema>;

// `GET /dashboard` for staff: the open work in their warehouses and their own open orders.
export const staffDashboardSchema = z.object({
  dataAsOf: z.string(),
  counts: z.object({
    goodsToReceive: z.number(),
    ordersToPick: z.number(),
    myDeliveries: z.number(),
    myOpenSalesOrders: z.number(),
  }),
  openOrders: z.array(salesOrderRowSchema),
});
export type TStaffDashboard = z.infer<typeof staffDashboardSchema>;
