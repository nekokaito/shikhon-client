import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatCoursePrice } from "@/lib/courses";
import type { CatalogCourse } from "@/types/course";
import CourseInstructor from "./CourseInstructor";
import CourseThumbnail from "./CourseThumbnail";

export default function CourseCard({ course }: { course: CatalogCourse }) {
  return (
    <Link
      href={`/courses/${course.id}`}
      aria-label={`View course: ${course.title}`}
      className="block rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <Card className="h-full rounded-2xl pt-0 shadow-sm transition-shadow hover:shadow-md">
        <CourseThumbnail url={course.thumbnail_url} />
        <CardContent className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-semibold text-primary">
              {course.category_name}
            </span>
            <Badge variant="outline" className="capitalize">
              {course.level}
            </Badge>
          </div>
          <h2 className="text-lg leading-snug font-semibold wrap-break-word">
            {course.title}
          </h2>
          <CourseInstructor
            name={course.instructor_name}
            photo={course.instructor_avatar_url}
          />
        </CardContent>
        <CardFooter className="justify-between gap-2 bg-white">
          <span className="text-lg font-semibold">
            {formatCoursePrice(course.price)}
          </span>
          <span className={buttonVariants({ variant: "outline" })}>
            View course <ArrowUpRight aria-hidden="true" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
