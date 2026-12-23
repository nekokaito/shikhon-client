"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import api from "@/lib/axios";
import CourseForm from "@/components/dashboard/CourseForm";
import LoadingSpinner from "@/components/dashboard/LoadingSpinner";
import { ButtonLink } from "@/components/ui/button-link";
import type { Course } from "@/types/course";

export default function EditCoursePage() {
  const { id } = useParams<{ id: string }>();

  const [course, setCourse] = useState<Course | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get<Course[]>("/courses/my-courses")
      .then(({ data }) => {
        const selected = data.find((course) => String(course.id) === id);

        setCourse(selected ?? null);
        setError(false);
        setLoadedId(id);
      })
      .catch(() => {
        setCourse(null);
        setError(true);
        setLoadedId(id);
      });
  }, [id]);

  if (loadedId !== id) {
    return <LoadingSpinner />;
  }

  if (error || !course) {
    return (
      <div className="space-y-4">
        <p className="text-red-500">
          {error
            ? "Failed to load course"
            : "Course not found or access denied"}
        </p>

        <ButtonLink href="/dashboard/instructor/courses">
          Back to courses
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Edit Course</h1>

        <p className="mt-1 text-sm text-slate-500">
          Update your course information.
        </p>
      </div>

      <CourseForm key={course.id} course={course} />
    </div>
  );
}
