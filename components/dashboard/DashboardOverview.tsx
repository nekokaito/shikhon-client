"use client";

import { useEffect, useState } from "react";
import { Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";
import api from "@/lib/axios";
import { formatCoursePrice } from "@/lib/courses";
import type { Role } from "@/types/auth";

const metrics = {
  admin: [
    ["users", "Total users"],
    ["students", "Students"],
    ["instructors", "Instructors"],
    ["courses", "Total courses"],
    ["publishedCourses", "Published courses"],
    ["activeEnrollments", "Active enrollments"],
    ["revenue", "Gross paid revenue", true],
    ["pendingPayments", "Pending payments"],
  ],
  instructor: [
    ["courses", "My courses"],
    ["publishedCourses", "Published courses"],
    ["lessons", "Lessons"],
    ["activeEnrollments", "Active enrollments"],
  ],
  student: [
    ["activeCourses", "Active courses"],
    ["completedLessons", "Completed lessons"],
    ["completedCourses", "Completed courses"],
    ["totalPaid", "Total paid", true],
  ],
} as const;

export default function DashboardOverview({ role }: { role: Role }) {
  const [stats, setStats] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const cards = metrics[role];

  useEffect(() => {
    const controller = new AbortController();
    api.get(`/dashboard/${role}`, { signal: controller.signal }).then(
      ({ data }) => {
        if (!controller.signal.aborted) setStats(data);
      },
      () => {
        if (!controller.signal.aborted) setError(true);
      },
    );
    return () => controller.abort();
  }, [role, attempt]);

  return (
    <div className="space-y-6 rounded-3xl border border-violet-100 bg-white p-5 sm:p-8">
      <div>
        <span className="mb-4 grid size-11 place-items-center rounded-xl bg-violet-100 text-primary">
          <Presentation aria-hidden="true" className="size-5" />
        </span>
        <h1 className="font-heading text-3xl font-bold capitalize tracking-tight sm:text-4xl">
          {role} Overview
        </h1>
      </div>
      {error ? (
        <div className="space-y-3">
          <p role="alert" className="text-destructive">
            Could not load dashboard statistics.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setError(false);
              setAttempt((value) => value + 1);
            }}
          >
            Try again
          </Button>
        </div>
      ) : !stats ? (
        <p role="status" className="text-muted-foreground">
          Loading dashboard statistics…
        </p>
      ) : (
        <>
          {cards.every(([key]) => Number(stats[key]) === 0) && (
            <p className="text-muted-foreground">No activity yet.</p>
          )}
          <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(([key, label, currency]) => (
              <div
                key={key}
                className="rounded-2xl border border-violet-100 bg-violet-50/40 p-4"
              >
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-2 break-words text-2xl font-bold">
                  {currency
                    ? formatCoursePrice(stats[key])
                    : Number(stats[key]).toLocaleString()}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </div>
  );
}
