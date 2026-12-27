import type { TShelfState } from "./warehouses.types";

// The four states of the PRD map. The label is printed in every tile, so colour is never the only
// signal.
export const shelfStateLabels: Record<TShelfState, string> = {
  EMPTY: "Empty",
  IN_USE: "In use",
  EXPIRING: "Expiring soon",
  BLOCKED: "Blocked or expired",
};

export const shelfStateStyles: Record<TShelfState, string> = {
  EMPTY: "border-hairline bg-canvas text-muted",
  IN_USE: "border-hairline bg-success-soft text-success",
  EXPIRING: "border-hairline bg-warning-soft text-warning",
  BLOCKED: "border-transparent bg-error-soft text-error-strong",
};

// The short words and the solid cells of the warehouse page (drawing 6.3).
export const shelfStateShortLabels: Record<TShelfState, string> = {
  EMPTY: "Empty",
  IN_USE: "In use",
  EXPIRING: "Expires soon",
  BLOCKED: "Blocked",
};

export const shelfCellStyles: Record<TShelfState, string> = {
  EMPTY: "border-hairline bg-canvas text-muted",
  IN_USE: "border-hairline bg-success-soft text-success",
  EXPIRING: "border-hairline bg-warning-soft text-warning",
  BLOCKED: "border-hairline bg-error-soft text-error-strong",
};
