"use client";

import { useEffect, useState } from "react";
import CourseCard from "@/components/courses/CourseCard";
import CourseLoading from "@/components/courses/CourseLoading";
import api from "@/lib/axios";
import type { CatalogCourse, CourseCatalog } from "@/types/course";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function FeaturedCourses() {
  const [courses, setCourses] = useState<CatalogCourse[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get<CourseCatalog>("/courses", {
        params: { sort: "latest" },
        signal: controller.signal,
      })
      .then(
        ({ data }) => {
          if (!controller.signal.aborted) setCourses(data.courses.slice(0, 6));
        },
        () => {
          if (!controller.signal.aborted) setError(true);
        },
      );
    return () => controller.abort();
  }, []);

  return (
    <section id="courses" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Find your next{" "}
            <span className="font-script font-normal text-primary">skill.</span>
          </h2>

          <p className="mt-3 text-slate-600">
            Explore courses that match your interests.
          </p>
        </div>

        <ButtonLink href="/courses" variant="outline" className="rounded-full">
          View all courses
          <ArrowUpRight size={18} />
        </ButtonLink>
      </div>

      {error ? (
        <p role="alert" className="mt-8 text-destructive">
          Could not load featured courses.
        </p>
      ) : !courses ? (
        <div className="mt-8">
          <CourseLoading />
        </div>
      ) : courses.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No courses published yet.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}
