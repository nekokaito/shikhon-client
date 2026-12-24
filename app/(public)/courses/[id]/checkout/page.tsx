"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isAxiosError } from "axios";
import CheckoutForm from "@/components/courses/CheckoutForm";
import CourseLoading from "@/components/courses/CourseLoading";
import CourseThumbnail from "@/components/courses/CourseThumbnail";
import ProtectedRoute from "@/components/dashboard/ProtectedRoute";
import { Button, ButtonLink } from "@/components/ui/button";
import useAuth from "@/hooks/useAuth";
import api from "@/lib/axios";
import { formatCoursePrice } from "@/lib/courses";
import type { CourseDetails } from "@/types/course";
import type { PaymentResult } from "@/types/payment";

const paymentMethods = [
  { name: "Visa", file: "visa" },
  { name: "Mastercard", file: "master" },
  { name: "bKash", file: "bkash" },
  { name: "Nagad", file: "nagad" },
  { name: "Rocket", file: "dbblmobilebank" },
];

function Checkout({ id }: { id: string }) {
  const { user } = useAuth();
  const [course, setCourse] = useState<CourseDetails | null>(null);
  const [enrolled, setEnrolled] = useState(false);
  const [payment, setPayment] = useState<PaymentResult>({ status: null });
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function loadCheckout() {
      try {
        const [details, enrollment, paymentStatus] = await Promise.all([
          api.get<CourseDetails>(`/courses/${id}`, { signal }),
          api.get<{ enrolled: boolean }>(`/enrollments/check/${id}`, {
            signal,
          }),
          api.get<PaymentResult>(`/payments/status/${id}`, { signal }),
        ]);
        if (signal.aborted) return;
        setCourse(details.data);
        setEnrolled(enrollment.data.enrolled);
        setPayment(paymentStatus.data);
      } catch (error) {
        if (signal.aborted) return;
        const status = isAxiosError(error) ? error.response?.status : undefined;
        setError(
          status === 400 || status === 404
            ? "Course unavailable."
            : "Could not load checkout.",
        );
        controller.abort();
      }
    }

    loadCheckout();
    return () => controller.abort();
  }, [id, retry]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-12">
      <ButtonLink href={`/courses/${id}`} variant="outline">
        <ArrowLeft aria-hidden="true" /> Back to course
      </ButtonLink>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Course checkout
      </h1>
      {error && (
        <div role="alert" className="mt-6 space-y-3">
          <p>{error}</p>
          <Button
            variant="outline"
            onClick={() => {
              setError("");
              setRetry((value) => value + 1);
            }}
          >
            Try again
          </Button>
        </div>
      )}
      {!error && !course && <CourseLoading variant="checkout" />}
      {course && (
        <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_20rem]">
          <section className="rounded-2xl border p-5 sm:p-7">
            {enrolled ? (
              <div className="space-y-4">
                <p>You’re already enrolled in this course.</p>
                <ButtonLink href={`/dashboard/student/courses/${id}`}>
                  Open course
                </ButtonLink>
              </div>
            ) : (
              <CheckoutForm
                courseId={id}
                name={user?.name ?? ""}
                payment={payment}
                onPaymentChange={setPayment}
              />
            )}
          </section>
          <aside className="overflow-hidden rounded-2xl border">
            <CourseThumbnail url={course.thumbnail_url} />
            <div className="space-y-4 p-5">
              <h2 className="text-lg font-semibold">{course.title}</h2>
              <div className="flex justify-between gap-2 border-t pt-4 font-semibold">
                <span>Total</span>
                <span>
                  {formatCoursePrice(
                    payment.status === "pending" || payment.status === "paid"
                      ? (payment.amount ?? course.price)
                      : course.price,
                  )}
                </span>
              </div>
              {!enrolled && (
                <div className="space-y-2 border-t pt-4">
                  <h3 className="text-sm font-semibold">Payment methods</h3>
                  <ul className="flex flex-wrap gap-2">
                    {paymentMethods.map(({ name, file }) => (
                      <li
                        key={file}
                        className="grid h-9 w-11 place-items-center rounded-md border"
                      >
                        <Image
                          src={`/payments/${file}.png`}
                          alt={name}
                          width={32}
                          height={28}
                          unoptimized
                          className="h-7 w-8 object-contain"
                        />
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted-foreground">
                    SSLCommerz shows the card, mobile wallet, and internet
                    banking options enabled for this store. This checkout uses
                    the test gateway.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function CheckoutFromRoute() {
  const { id } = useParams<{ id: string }>();
  return <Checkout key={id} id={encodeURIComponent(id)} />;
}

export default function CheckoutPage() {
  return (
    <ProtectedRoute role="student">
      <Suspense fallback={<CourseLoading variant="checkout" />}>
        <CheckoutFromRoute />
      </Suspense>
    </ProtectedRoute>
  );
}
