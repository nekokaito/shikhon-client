import CourseCard from "@/components/courses/CourseCard";
import CourseLoading from "@/components/courses/CourseLoading";

import type { CatalogCourse } from "@/types/course";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function FeaturedCourses({
  courses,
  error,
}: {
  courses: CatalogCourse[] | null;
  error: boolean;
}) {
  return (
    <section id="courses" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Find your next{" "}
            <span className="font-script font-normal text-primary">skill.</span>
          </h2>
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
          {courses.slice(0, 6).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}
