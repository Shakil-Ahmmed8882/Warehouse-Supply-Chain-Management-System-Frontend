"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { TArrival } from "../receiving.types";
import { useArrivals } from "../services/receiving.service.hooks";
import { CountFlow } from "./count/CountFlow";

type TReceiveDeliveryProps = {
  orderId: string;
  base: string;
  onClose: () => void;
};

// The delivery sheet of one order, opened from another page such as the dashboard.
export function ReceiveDelivery(props: TReceiveDeliveryProps) {
  const { orderId, base, onClose } = props;
  const query = useArrivals();
  // Kept as it was when opened: saving takes the order off the list.
  const [arrival, setArrival] = useState<TArrival | null>(null);
  const found = query.data?.find((row) => row.purchaseOrder.id === orderId);
  if (!arrival && found) setArrival(found);
  const isGone = !arrival && !found && (query.isSuccess || query.isError) && !query.isFetching;

  useEffect(() => {
    if (!isGone) return;
    toast.error("This delivery could not be opened. Look for it under Arrivals.");
    onClose();
  }, [isGone, onClose]);

  if (!arrival) return null;
  return <CountFlow arrival={arrival} isOpen onClose={onClose} base={base} />;
}
