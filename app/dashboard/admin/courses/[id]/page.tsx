"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, ListVideo } from "lucide-react";
import { isAxiosError } from "axios";

import LoadingSpinner from "@/components/dashboard/LoadingSpinner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import api from "@/lib/axios";
import type { AdminCourse } from "@/types/course";
import type { Lesson } from "@/types/lesson";

function CourseDetails({ id }: { id: string }) {
  const [course, setCourse] = useState<AdminCourse | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const courseId = encodeURIComponent(id);

    async function loadCourse() {
      try {
        const [courseResponse, lessonResponse] = await Promise.all([
          api.get<AdminCourse>(`/courses/admin/${courseId}`, { signal }),
          api.get<Lesson[]>(`/lessons/manage/${courseId}`, { signal }),
        ]);
        if (signal.aborted) return;
        setCourse(courseResponse.data);
        setLessons(lessonResponse.data);
      } catch (error) {
        if (signal.aborted) return;
        setError(
          isAxiosError(error) && error.response?.status === 404
            ? "Course not found."
            : "Failed to load the course and its lessons.",
        );
      }
    }

    void loadCourse();
    return () => controller.abort();
  }, [id, retry]);

  if (error) {
    return (
      <div className="space-y-3 py-10 text-center">
        <p role="alert" className="text-muted-foreground">
          {error}
        </p>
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
    );
  }

  if (!course) return <LoadingSpinner />;

  const price = Number(course.price).toLocaleString("en-BD", {
    style: "currency",
    currency: "BDT",
  });
  const details = [
    { label: "Instructor", value: course.instructor_name },
    { label: "Category", value: course.category_name },
    { label: "Price", value: price },
    { label: "Level", value: course.level, className: "capitalize" },
    { label: "Course ID", value: course.id, className: "break-all font-mono" },
  ];

  return (
    <>
      <section className="space-y-5 rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold wrap-anywhere">
            {course.title}
          </h1>
          <Badge variant="secondary" className="capitalize">
            {course.status}
          </Badge>
        </div>
        <p className="whitespace-pre-wrap wrap-anywhere text-sm text-muted-foreground">
          {course.description}
        </p>
        <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {details.map(({ label, value, className }) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className={className}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="overflow-hidden rounded-xl border bg-card">
        <h2 className="flex items-center gap-2 border-b p-4 font-semibold">
          <ListVideo aria-hidden="true" className="size-5 text-primary" />
          Lessons ({lessons.length})
        </h2>
        {lessons.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">
            No lessons yet.
          </p>
        ) : (
          <ol className="divide-y">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="space-y-2 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium wrap-anywhere">
                    {lesson.position}. {lesson.title}
                  </h3>
                  <Badge variant="outline">
                    {lesson.is_preview ? "Free preview" : "Enrolled students"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {Math.floor(lesson.duration_seconds / 60)}m{" "}
                  {lesson.duration_seconds % 60}s
                </p>
                {lesson.description && (
                  <p className="whitespace-pre-wrap wrap-anywhere text-sm">
                    {lesson.description}
                  </p>
                )}
                {/^https?:\/\//i.test(lesson.video_url) && (
                  <ButtonLink
                    href={lesson.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                    aria-label={`Watch ${lesson.title} (opens in a new tab)`}
                  >
                    Watch video
                  </ButtonLink>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}

function SelectedCourse() {
  const { id } = useParams<{ id: string }>();
  return <CourseDetails key={id} id={id} />;
}

export default function AdminCourseDetailsPage() {
  return (
    <div className="space-y-6">
      <ButtonLink href="/dashboard/admin/courses" variant="ghost">
        <ArrowLeft className="size-4" />
        Back to courses
      </ButtonLink>
      <Suspense fallback={<LoadingSpinner />}>
        <SelectedCourse />
      </Suspense>
    </div>
  );
}
