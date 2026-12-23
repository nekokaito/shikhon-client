"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { isAxiosError } from "axios";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import CheckoutForm from "@/components/courses/CheckoutForm";
import api from "@/lib/axios";
import { formatCourseDuration, formatCoursePrice } from "@/lib/courses";
import useAuth from "@/hooks/useAuth";
import CourseCurriculum from "@/components/courses/CourseCurriculum";
import CourseInstructor from "@/components/courses/CourseInstructor";
import CourseLoading from "@/components/courses/CourseLoading";
import CourseThumbnail from "@/components/courses/CourseThumbnail";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import type { CourseDetails } from "@/types/course";
import type { PublicLesson } from "@/types/lesson";

function EnrollmentButton({ id }: { id: string }) {
  const { user, loading } = useAuth();

  const [showCheckout, setShowCheckout] = useState(false);
  const [enrolled, setEnrolled] = useState<boolean | null>(null);

  const className = "h-11 w-full";

  useEffect(() => {
    if (user?.role !== "student") return;

    const controller = new AbortController();

    api
      .get(`/enrollments/check/${id}`, {
        signal: controller.signal,
      })
      .then(({ data }) => setEnrolled(data.enrolled))
      .catch(() => {
        if (!controller.signal.aborted) setEnrolled(null);
      });

    return () => controller.abort();
  }, [id, user]);

  if (loading) {
    return (
      <Button disabled className={className}>
        Please wait...
      </Button>
    );
  }

  if (!user) {
    const next = encodeURIComponent(`/courses/${id}`);

    return (
      <ButtonLink href={`/login?next=${next}`} className={className}>
        Enroll Now
      </ButtonLink>
    );
  }

  if (user.role !== "student") return null;

  if (enrolled) {
    return (
      <ButtonLink href="/dashboard/student/courses" className={className}>
        Go to My Courses
      </ButtonLink>
    );
  }

  if (enrolled === null) {
    return (
      <Button disabled className={className}>
        Checking enrollment...
      </Button>
    );
  }

  if (showCheckout) {
    return <CheckoutForm courseId={id} />;
  }

  return (
    <Button className={className} onClick={() => setShowCheckout(true)}>
      Enroll Now
    </Button>
  );
}

function CourseDetailsContent({ id }: { id: string }) {
  const [course, setCourse] = useState<CourseDetails | null>(null);
  const [lessons, setLessons] = useState<PublicLesson[]>([]);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const courseId = encodeURIComponent(id);

    async function loadCourse() {
      try {
        const [courseResponse, lessonResponse] = await Promise.all([
          api.get<CourseDetails>(`/courses/${courseId}`, { signal }),
          api.get<PublicLesson[]>(`/lessons/course/${courseId}`, { signal }),
        ]);
        if (signal.aborted) return;
        setCourse(courseResponse.data);
        setLessons(lessonResponse.data);
      } catch (error) {
        if (signal.aborted) return;
        const status = isAxiosError(error) ? error.response?.status : undefined;
        setErrorStatus(status ?? 500);
        controller.abort();
      }
    }

    loadCourse();
    return () => controller.abort();
  }, [id, retry]);

  if (errorStatus !== null) {
    let message = "The course could not be loaded.";
    if (errorStatus === 400) message = "The course ID is invalid.";
    if (errorStatus === 404) message = "Course not found.";
    return (
      <div role="alert" className="mt-7 rounded-2xl border p-8 text-center">
        <h1 className="text-xl font-semibold">{message}</h1>
        {errorStatus !== 400 && errorStatus !== 404 && (
          <Button
            className="mt-4"
            onClick={() => {
              setErrorStatus(null);
              setRetry((count) => count + 1);
            }}
          >
            Try again
          </Button>
        )}
      </div>
    );
  }

  if (!course) return <CourseLoading />;
  const lessonCount = course.lesson_count ?? lessons.length;
  const duration =
    course.duration_seconds ??
    lessons.reduce((total, lesson) => total + lesson.duration_seconds, 0);

  return (
    <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <section className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-primary">
            {course.category_name}
          </span>
          <Badge variant="outline" className="bg-white capitalize">
            {course.level}
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight wrap-break-word sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-6 leading-relaxed wrap-break-word whitespace-pre-line text-muted-foreground">
          {course.description}
        </p>
        <div className="mt-5">
          <CourseInstructor
            name={course.instructor_name}
            photo={course.instructor_avatar_url}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm font-medium">
          <span className="flex items-center gap-2">
            <BookOpen aria-hidden="true" className="size-4 text-primary" />
            {lessonCount} {lessonCount === 1 ? "lesson" : "lessons"}
          </span>
          <span className="flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4 text-primary" />
            {formatCourseDuration(duration)}
          </span>
        </div>
      </section>
      <aside className="overflow-hidden rounded-2xl border bg-white shadow-sm lg:sticky lg:top-24 lg:row-span-2">
        <CourseThumbnail url={course.thumbnail_url} />
        <div className="space-y-4 p-5">
          <p className="text-2xl font-semibold">
            {formatCoursePrice(course.price)}
          </p>
          <EnrollmentButton id={course.id} />
        </div>
      </aside>
      <div className="min-w-0">
        <CourseCurriculum lessons={lessons} />
      </div>
    </div>
  );
}

function CourseFromRoute() {
  const { id } = useParams<{ id: string }>();
  return <CourseDetailsContent key={id} id={id} />;
}

export default function CourseDetailsPage() {
  return (
    <div className="mx-auto min-h-96 max-w-7xl px-5 py-8 sm:px-6 sm:py-10">
      <ButtonLink href="/courses" variant="outline">
        <ArrowLeft aria-hidden="true" /> All courses
      </ButtonLink>
      <Suspense fallback={<CourseLoading />}>
        <CourseFromRoute />
      </Suspense>
    </div>
  );
}
