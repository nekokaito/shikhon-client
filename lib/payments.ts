import type { PaymentStatus } from "@/types/payment";

export const paymentLabels: Record<PaymentStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  failed: "Failed",
  cancelled: "Cancelled",
  expired: "Expired",
  review: "Needs review",
};

export function trustedPaymentUrl(value: string) {
  try {
    const url = new URL(value);
    if (
      url.origin === "https://sandbox.sslcommerz.com" &&
      !url.username &&
      !url.password
    ) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}
