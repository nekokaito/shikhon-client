"use client";

import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { Archive, BookOpen, CheckCircle2, FileText } from "lucide-react";
import { toast } from "sonner";

import AdminCourseTable from "@/components/dashboard/AdminCourseTable";
import DashboardSearch from "@/components/dashboard/DashboardSearch";
import { Button } from "@/components/ui/button";
import api from "@/lib/axios";
import type { AdminCourse, CourseStatus } from "@/types/course";

const statusActions = {
  published: "Publish",
  draft: "Unpublish",
  archived: "Archive",
};

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<AdminCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCourses() {
      setLoading(true);
      setError(false);

      try {
        const { data } = await api.get<AdminCourse[]>("/courses/admin", {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) setCourses(data);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadCourses();
    return () => controller.abort();
  }, [retry]);

  async function changeStatus(course: AdminCourse, status: CourseStatus) {
    if (updating !== null) return;

    const action =
      course.status === "archived" && status === "draft"
        ? "Restore to draft"
        : statusActions[status];

    if (!window.confirm(`${action}: "${course.title}"?`)) return;

    setUpdating(course.id);
    try {
      const { data } = await api.patch<Pick<AdminCourse, "id" | "status">>(
        `/courses/admin/${course.id}/status`,
        { status },
      );
      setCourses((current) =>
        current.map((item) =>
          item.id === data.id ? { ...item, status: data.status } : item,
        ),
      );
      toast.success(`Course status changed to ${data.status}`);
    } catch (error) {
      toast.error(
        isAxiosError(error)
          ? error.response?.data?.message || "Failed to update course status"
          : "Failed to update course status",
      );
    } finally {
      setUpdating(null);
    }
  }

  const categories = [
    ...new Map(
      courses.map((course) => [course.category_id, course.category_name]),
    ),
  ].sort(([, first], [, second]) => first.localeCompare(second));
  const searchTerm = search.trim().toLowerCase();
  const filtered = courses.filter(
    (course) =>
      (course.title.toLowerCase().includes(searchTerm) ||
        course.instructor_name.toLowerCase().includes(searchTerm)) &&
      (!statusFilter || course.status === statusFilter) &&
      (!categoryFilter || course.category_id === categoryFilter),
  );

  const stats = [
    { label: "Total courses", count: courses.length, icon: BookOpen },
    {
      label: "Published",
      count: courses.filter((course) => course.status === "published").length,
      icon: CheckCircle2,
    },
    {
      label: "Draft",
      count: courses.filter((course) => course.status === "draft").length,
      icon: FileText,
    },
    {
      label: "Archived",
      count: courses.filter((course) => course.status === "archived").length,
      icon: Archive,
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Courses</h1>

      {loading ? (
        <p role="status" className="py-10 text-center text-muted-foreground">
          Loading courses…
        </p>
      ) : error ? (
        <div className="space-y-3 py-10 text-center">
          <p role="alert" className="text-muted-foreground">
            Failed to load courses.
          </p>
          <Button
            variant="outline"
            onClick={() => setRetry((value) => value + 1)}
          >
            Try again
          </Button>
        </div>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map(({ label, count, icon: Icon }) => (
              <div
                key={label}
                className="space-y-3 rounded-xl border bg-card p-4 sm:p-5"
              >
                <dt className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
                  {label}
                  <Icon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-primary"
                  />
                </dt>
                <dd className="text-2xl font-semibold tabular-nums">{count}</dd>
              </div>
            ))}
          </dl>

          {courses.length === 0 ? (
            <div className="space-y-3 rounded-xl border bg-card p-10 text-center">
              <BookOpen
                aria-hidden="true"
                className="mx-auto size-6 text-muted-foreground"
              />
              <p className="font-medium">No courses yet</p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 py-1 sm:flex-row sm:flex-wrap">
                <div className="sm:min-w-64 sm:flex-1">
                  <DashboardSearch
                    aria-label="Search by title or instructor"
                    placeholder="Search by title or instructor"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-11 rounded-lg border bg-card px-4 text-sm"
                >
                  <option value="">All statuses</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
                <select
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="h-11 max-w-full rounded-lg border bg-card px-4 text-sm"
                >
                  <option value="">All categories</option>
                  {categories.map(([id, name]) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              {filtered.length ? (
                <AdminCourseTable
                  courses={filtered}
                  updating={updating}
                  onStatusChange={changeStatus}
                />
              ) : (
                <p className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
                  No courses match your search and filters.
                </p>
              )}

              <p className="text-sm text-muted-foreground" aria-live="polite">
                Showing {filtered.length} of {courses.length} courses
              </p>
            </>
          )}
        </>
      )}
    </div>
  );
}
