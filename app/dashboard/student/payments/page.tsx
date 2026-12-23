"use client";

import { useEffect, useState } from "react";
import { CreditCard, Wallet } from "lucide-react";

import api from "@/lib/axios";
import { formatCoursePrice } from "@/lib/courses";
import { Badge } from "@/components/ui/badge";
import type { Payment } from "@/types/payment";

const statusColors = {
  paid: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  failed: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-700",
};

export default function StudentPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPayments() {
      try {
        const { data } = await api.get<Payment[]>("/payments/my-payments", {
          signal: controller.signal,
        });

        setPayments(data);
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
  }, []);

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
          View and track your course payments.
        </p>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Loading payments...</p>
      ) : error ? (
        <p role="alert" className="text-destructive">
          Failed to load payments.
        </p>
      ) : (
        <>
          {/* Payment summary */}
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

              <h2 className="mt-3 text-2xl font-bold">{paidPayments.length}</h2>
            </div>
          </div>

          {/* Payment history */}
          {payments.length === 0 ? (
            <div className="rounded-2xl border bg-white p-10 text-center">
              <CreditCard className="mx-auto mb-4 size-10 text-primary" />

              <h2 className="text-xl font-semibold">No payments yet</h2>

              <p className="mt-2 text-muted-foreground">
                Your course payments will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="p-4">Course</th>
                    <th className="p-4">Transaction ID</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Method</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment.id} className="border-b last:border-0">
                      <td className="p-4 font-medium">
                        {payment.course_title}
                      </td>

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
                          {payment.status}
                        </Badge>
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
