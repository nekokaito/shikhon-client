"use client";

import { useEffect, useRef, useState } from "react";
import { CreditCard, Wallet } from "lucide-react";

import api from "@/lib/axios";
import { formatCoursePrice } from "@/lib/courses";
import { downloadPaymentReceipt } from "@/lib/payment-receipt";
import useAuth from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { paymentLabels } from "@/lib/payments";
import { toast } from "sonner";
import type { Payment, PaymentResult } from "@/types/payment";
import LoadingSpinner from "./LoadingSpinner";

const statusColors = {
  paid: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  failed: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-700",
  expired: "bg-gray-100 text-gray-700",
  review: "bg-orange-100 text-orange-800",
};

export default function PaymentHistory({ admin = false }: { admin?: boolean }) {
  const { user } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [checking, setChecking] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPayments() {
      try {
        const { data } = await api.get<Payment[]>(
          admin ? "/payments/admin" : "/payments/my-payments",
          {
            signal: controller.signal,
          },
        );

        if (!controller.signal.aborted) {
          setPayments(data);
          setError(false);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPayments();

    return () => controller.abort();
  }, [admin, refresh]);

  async function checkPayment(id: string) {
    if (inFlight.current) return;
    inFlight.current = true;
    setChecking(id);
    try {
      const { data } = await api.post<PaymentResult>(`/payments/check/${id}`);
      if (data.status === "paid") toast.success("Payment confirmed.");
      else if (data.status)
        toast.info(data.message || paymentLabels[data.status]);
      setRefresh((value) => value + 1);
    } catch {
      toast.error("Could not check payment. Try again.");
    } finally {
      inFlight.current = false;
      setChecking(null);
    }
  }

  async function downloadReceipt(payment: Payment) {
    setDownloading(payment.id);
    try {
      await downloadPaymentReceipt(payment, admin ? undefined : user?.name);
    } catch {
      toast.error("Could not download the receipt. Try again.");
    } finally {
      setDownloading(null);
    }
  }

  const paidPayments = payments.filter((payment) => payment.status === "paid");

  const totalSpent = paidPayments.reduce(
    (total, payment) => total + Number(payment.amount),
    0,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payment History</h1>

        <p className="mt-1 text-muted-foreground">
          {admin
            ? "Review course payments and their statuses."
            : "View and track your course payments."}
        </p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <p role="alert" className="text-destructive">
          Failed to load payments.
        </p>
      ) : (
        <>
          {!admin && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <Wallet className="size-5 text-primary" />
                </div>

                <h2 className="mt-3 text-2xl font-bold">
                  {formatCoursePrice(totalSpent)}
                </h2>
              </div>

              <div className="rounded-2xl border bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Successful Payments
                  </p>
                  <CreditCard className="size-5 text-primary" />
                </div>

                <h2 className="mt-3 text-2xl font-bold">
                  {paidPayments.length}
                </h2>
              </div>
            </div>
          )}
          {payments.length === 0 ? (
            <div className="rounded-2xl border bg-white p-10 text-center">
              <CreditCard className="mx-auto mb-4 size-10 text-primary" />

              <h2 className="text-xl font-semibold">No payments yet</h2>

              <p className="mt-2 text-muted-foreground">
                {admin
                  ? "Course payments will appear here."
                  : "Your course payments will appear here."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="p-4">Course</th>
                    {admin && <th className="p-4">Student</th>}
                    <th className="p-4">Transaction ID</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Method</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment.id} className="border-b last:border-0">
                      <td className="p-4 font-medium">
                        {payment.course_title}
                      </td>

                      {admin && (
                        <td className="p-4">
                          <p>{payment.student_name}</p>
                          <p className="text-muted-foreground">
                            {payment.student_email}
                          </p>
                        </td>
                      )}
                      <td className="p-4 font-mono text-xs">
                        {payment.transaction_id}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {formatCoursePrice(payment.amount)}
                      </td>

                      <td className="p-4">{payment.payment_method || "—"}</td>

                      <td className="p-4 whitespace-nowrap">
                        {new Date(payment.created_at).toLocaleDateString(
                          "en-GB",
                        )}
                      </td>

                      <td className="p-4">
                        <Badge
                          className={`capitalize ${statusColors[payment.status]}`}
                        >
                          {paymentLabels[payment.status]}
                        </Badge>
                      </td>
                      <td className="space-y-2 p-4">
                        {payment.status === "paid" && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={downloading !== null}
                            onClick={() => void downloadReceipt(payment)}
                          >
                            {downloading === payment.id
                              ? "Downloading…"
                              : "Download receipt"}
                          </Button>
                        )}
                        {!admin && payment.status === "pending" && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={checking !== null}
                            onClick={() => void checkPayment(payment.id)}
                          >
                            {checking === payment.id
                              ? "Checking…"
                              : "Check status"}
                          </Button>
                        )}
                        {!admin &&
                          (payment.can_retry || payment.can_resume) && (
                            <ButtonLink
                              size="sm"
                              variant="outline"
                              href={`/courses/${payment.course_id}/checkout`}
                            >
                              {payment.can_retry
                                ? "Retry payment"
                                : "Open checkout"}
                            </ButtonLink>
                          )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
