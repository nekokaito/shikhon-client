"use client";

import { useEffect, useState } from "react";
import { BookOpen, ArrowRight } from "lucide-react";

import api from "@/lib/axios";
import CourseThumbnail from "@/components/courses/CourseThumbnail";
import { ButtonLink } from "@/components/ui/button";
import type { EnrolledCourse } from "@/types/course";
import LoadingSpinner from "@/components/dashboard/LoadingSpinner";

export default function MyCoursesPage() {
  const [courses, setCourses] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCourses() {
      try {
        const { data } = await api.get<EnrolledCourse[]>(
          "/enrollments/my-courses",
          { signal: controller.signal },
        );

        setCourses(data);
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

    loadCourses();

    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>

        <p className="mt-1 text-muted-foreground">
          Continue your learning journey.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <p role="alert" className="text-destructive">
          Failed to load your courses.
        </p>
      ) : courses.length === 0 ? (
        <div className="rounded-2xl border bg-white p-10 text-center">
          <BookOpen className="mx-auto mb-4 size-10 text-primary" />

          <h2 className="text-xl font-semibold">No courses yet</h2>

          <p className="mt-2 text-muted-foreground">
            Explore our courses and start learning.
          </p>

          <ButtonLink href="/courses" className="mt-5">
            Browse Courses
          </ButtonLink>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm"
            >
              <CourseThumbnail url={course.thumbnail_url} />

              <div className="flex flex-1 flex-col space-y-3 p-5">
                <span className="text-xs font-medium text-green-600">
                  Enrolled
                </span>

                <h2 className="text-lg font-semibold">{course.title}</h2>

                <p className="text-sm text-muted-foreground">
                  {course.instructor_name}
                </p>

                <p className="text-xs text-muted-foreground">
                  Enrolled on{" "}
                  {new Date(course.enrolled_at).toLocaleDateString("en-GB")}
                </p>

                <div className="flex-1" />

                <ButtonLink
                  href={`/dashboard/student/courses/${course.id}`}
                  className="h-10 w-full"
                >
                  Continue Learning
                  <ArrowRight />
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
