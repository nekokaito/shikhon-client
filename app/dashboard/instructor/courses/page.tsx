"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Archive, BookOpen, ListVideo } from "lucide-react";
import { toast } from "sonner";

import LoadingSpinner from "@/components/dashboard/LoadingSpinner";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { Course } from "@/types/course";

const statusClasses: Record<Course["status"], string> = {
  published: "bg-green-100 text-green-700",
  draft: "bg-yellow-100 text-yellow-700",
  archived: "bg-slate-100 text-slate-600",
};

function CourseStatusBadge({ status }: { status: Course["status"] }) {
  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs capitalize ${statusClasses[status]}`}
    >
      {status}
    </span>
  );
}

export default function InstructorCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [archiving, setArchiving] = useState<Course["id"] | null>(null);

  async function loadCourses() {
    setLoading(true);
    setError(false);

    try {
      const { data } = await api.get<Course[]>("/courses/my-courses");
      setCourses(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitialCourses() {
      try {
        const { data } = await api.get<Course[]>("/courses/my-courses");

        if (active) {
          setCourses(data);
        }
      } catch {
        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadInitialCourses();

    return () => {
      active = false;
    };
  }, []);

  async function archiveCourse(id: Course["id"]) {
    if (!confirm("Are you sure you want to archive this course?")) {
      return;
    }

    setArchiving(id);

    try {
      await api.delete(`/courses/${id}`);

      setCourses((previous) =>
        previous.map((course) =>
          course.id === id ? { ...course, status: "archived" } : course,
        ),
      );

      toast.success("Course archived successfully");
    } catch {
      toast.error("Failed to archive course");
    } finally {
      setArchiving(null);
    }
  }

  const stats = [
    { name: "Total Courses", value: courses.length },
    {
      name: "Published",
      value: courses.filter((c) => c.status === "published").length,
    },
    {
      name: "Drafts",
      value: courses.filter((c) => c.status === "draft").length,
    },
  ];

  function courseActions(course: Course) {
    return (
      <>
        <ButtonLink
          href={`/dashboard/instructor/courses/${course.id}/edit`}
          variant="outline"
          size="sm"
        >
          <Pencil size={16} />
          Edit
        </ButtonLink>
        <ButtonLink
          href={`/dashboard/instructor/courses/${course.id}/lessons`}
          variant="outline"
          size="sm"
        >
          <ListVideo className="size-4" />
          Lessons
        </ButtonLink>
        <Button
          variant="ghost"
          size="sm"
          disabled={course.status === "archived" || archiving !== null}
          onClick={() => archiveCourse(course.id)}
        >
          <Archive size={16} />
          {archiving === course.id ? "Archiving…" : "Archive"}
        </Button>
      </>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">My Courses</h1>

          <p className="mt-1 text-sm text-slate-500">
            Create and manage your courses.
          </p>
        </div>

        <ButtonLink href="/dashboard/instructor/courses/create">
          <Plus size={18} />
          Create Course
        </ButtonLink>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="space-y-3 py-10 text-center">
          <p className="text-red-500">Failed to load courses.</p>
          <Button onClick={loadCourses}>Try again</Button>
        </div>
      ) : (
        <>
          {/* Statistics */}
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.name}
                className="space-y-3 rounded-2xl border bg-white p-5"
              >
                <BookOpen className="text-primary" size={22} />

                <p className="text-sm text-slate-500">{stat.name}</p>

                <h2 className="text-3xl font-semibold">{stat.value}</h2>
              </div>
            ))}
          </div>

          {courses.length === 0 ? (
            <div className="space-y-4 rounded-2xl border bg-white p-12 text-center">
              <BookOpen className="mx-auto text-slate-400" />

              <h2 className="font-semibold">No courses yet</h2>

              <p className="text-sm text-slate-500">
                Create your first course to get started.
              </p>

              <ButtonLink href="/dashboard/instructor/courses/create">
                Create Course
              </ButtonLink>
            </div>
          ) : (
            <>
              <ul
                role="list"
                aria-label="My courses"
                className="grid gap-4 sm:grid-cols-2 xl:hidden"
              >
                {courses.map((course) => (
                  <li key={course.id} className="min-w-0">
                    <Card className="h-full">
                      <CardHeader className="flex items-start justify-between gap-3">
                        <h2 className="text-base font-semibold wrap-anywhere">
                          {course.title}
                        </h2>
                        <CourseStatusBadge status={course.status} />
                      </CardHeader>
                      <CardContent className="flex-1">
                        <dl className="grid grid-cols-2 gap-3">
                          <div>
                            <dt className="text-xs text-muted-foreground">
                              Price
                            </dt>
                            <dd>৳{Number(course.price).toLocaleString()}</dd>
                          </div>
                          <div>
                            <dt className="text-xs text-muted-foreground">
                              Level
                            </dt>
                            <dd className="capitalize">{course.level}</dd>
                          </div>
                        </dl>
                      </CardContent>
                      <CardFooter className="flex-wrap gap-2">
                        {courseActions(course)}
                      </CardFooter>
                    </Card>
                  </li>
                ))}
              </ul>

              <div className="hidden overflow-x-auto rounded-2xl border bg-white xl:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b bg-slate-50 text-slate-500">
                    <tr>
                      <th className="p-4">Course</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Level</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map((course) => (
                      <tr key={course.id} className="border-b last:border-0">
                        <td className="p-4 font-medium">{course.title}</td>

                        <td className="whitespace-nowrap p-4">
                          ৳{Number(course.price).toLocaleString()}
                        </td>

                        <td className="p-4 capitalize">{course.level}</td>

                        <td className="p-4">
                          <CourseStatusBadge status={course.status} />
                        </td>

                        <td className="p-4">
                          <div className="flex gap-2">
                            {courseActions(course)}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
