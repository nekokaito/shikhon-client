"use client";

import { useRef, useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import api from "@/lib/axios";
import { paymentLabels, trustedPaymentUrl } from "@/lib/payments";
import { Button, ButtonLink } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PaymentResult } from "@/types/payment";

const billingInputClass =
  "h-12 rounded-xl border-violet-100 bg-slate-50/60 px-4 text-base focus-visible:border-primary focus-visible:ring-primary/15 md:text-base";

export default function CheckoutForm({
  courseId,
  name,
  payment,
  onPaymentChange,
}: {
  courseId: string;
  name: string;
  payment: PaymentResult;
  onPaymentChange: (payment: PaymentResult) => void;
}) {
  const [loading, setLoading] = useState(false);
  const inFlight = useRef(false);
  const pending = payment.status === "pending";

  async function requestPayment(
    url: string,
    payload?: Record<string, FormDataEntryValue | boolean>,
  ) {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    let leaving = false;

    try {
      const { data } = await api.post<PaymentResult>(url, payload);
      onPaymentChange(data);
      if (data.gatewayUrl) {
        const gatewayUrl = trustedPaymentUrl(data.gatewayUrl);
        if (!gatewayUrl) throw new Error("Invalid payment gateway address.");
        window.location.assign(gatewayUrl);
        leaving = true;
      } else if (data.status === "paid") {
        toast.success("Payment confirmed.");
      } else if (data.status && data.status !== "pending") {
        toast.info(paymentLabels[data.status]);
      }
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message ||
              "Could not check payment. Try again."
          : "Could not open the payment gateway.",
      );
    } finally {
      if (!leaving) {
        inFlight.current = false;
        setLoading(false);
      }
    }
  }

  function handlePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const billing = Object.fromEntries(new FormData(event.currentTarget));
    void requestPayment(`/payments/initiate/${courseId}`, billing);
  }

  if (payment.status === "paid") {
    return (
      <div className="space-y-4">
        <p role="status">Your payment is confirmed.</p>
        <ButtonLink href={`/dashboard/student/courses/${courseId}`}>
          Open course
        </ButtonLink>
      </div>
    );
  }
  if (pending && payment.paymentId) {
    const url = `/payments/check/${payment.paymentId}`;
    return (
      <div className="space-y-3">
        <p role="status">
          {payment.message ||
            "Payment confirmation is pending. Check again before paying."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => void requestPayment(url)}
          >
            Check payment status
          </Button>
          <Button
            disabled={loading}
            onClick={() => void requestPayment(url, { resume: true })}
          >
            Resume payment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handlePayment} className="space-y-4">
      <h2 className="text-xl font-semibold">Billing details</h2>
      {payment.status && <p role="status">{paymentLabels[payment.status]}</p>}
      <div className="space-y-2">
        <Label htmlFor="billing-name">Full name</Label>
        <Input
          id="billing-name"
          className={billingInputClass}
          name="name"
          autoComplete="name"
          defaultValue={name}
          maxLength={50}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone number</Label>
        <Input
          id="phone"
          className={billingInputClass}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="017XXXXXXXX"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          className={billingInputClass}
          name="address"
          autoComplete="street-address"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            className={billingInputClass}
            name="city"
            autoComplete="address-level2"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="postcode">Postcode</Label>
          <Input
            id="postcode"
            className={billingInputClass}
            name="postcode"
            autoComplete="postal-code"
            required
          />
        </div>
      </div>

      <Button type="submit" disabled={loading} className="h-11 w-full">
        {loading
          ? "Please wait..."
          : payment.status
            ? "Retry payment"
            : "Proceed to Payment"}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Secure checkout via SSLCommerz
      </p>
    </form>
  );
}
