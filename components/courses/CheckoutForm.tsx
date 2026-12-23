"use client";

import { useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CheckoutForm({
  courseId,
  name,
}: {
  courseId: string;
  name: string;
}) {
  const [loading, setLoading] = useState(false);

  async function handlePayment(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    const formData = new FormData(e.currentTarget);
    const billing = Object.fromEntries(formData);

    setLoading(true);

    try {
      const { data } = await api.post<{ gatewayUrl: string }>(
        `/payments/initiate/${courseId}`,
        billing,
      );

      window.location.href = data.gatewayUrl;
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message || "Payment failed"
          : "Payment failed",
      );

      setLoading(false);
    }
  }

  return (
    <form onSubmit={handlePayment} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="billing-name">Full name</Label>
        <Input
          id="billing-name"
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
          name="address"
          autoComplete="street-address"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" autoComplete="address-level2" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="postcode">Postcode</Label>
          <Input
            id="postcode"
            name="postcode"
            autoComplete="postal-code"
            required
          />
        </div>
      </div>

      <Button type="submit" disabled={loading} className="h-11 w-full">
        {loading ? "Please wait..." : "Proceed to Payment"}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Secure checkout via SSLCommerz
      </p>
    </form>
  );
}
