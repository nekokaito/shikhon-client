import Image from "next/image";
import { useState } from "react";
import { Archive, BookOpen, Eye } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { AdminCourse, CourseStatus } from "@/types/course";

const priceFormat = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
});

const statusClasses: Record<CourseStatus, string> = {
  published: "bg-green-100 text-green-700",
  draft: "bg-amber-100 text-amber-800",
  archived: "bg-slate-100 text-slate-700",
};

function CourseThumbnail({ url }: { url: string | null }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
      {url && !failed ? (
        <Image
          src={url}
          alt=""
          width={56}
          height={40}
          unoptimized
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <BookOpen aria-hidden="true" className="size-5 text-muted-foreground" />
      )}
    </div>
  );
}

interface AdminCourseTableProps {
  courses: AdminCourse[];
  updating: string | null;
  onStatusChange: (course: AdminCourse, status: CourseStatus) => void;
}

function CourseStatusBadge({ status }: { status: CourseStatus }) {
  return (
    <Badge className={`capitalize ${statusClasses[status]}`}>{status}</Badge>
  );
}

function CourseActions({
  course,
  updating,
  onStatusChange,
}: Omit<AdminCourseTableProps, "courses"> & { course: AdminCourse }) {
  const archived = course.status === "archived";
  const draft = course.status === "draft";
  const action = archived
    ? "Restore to draft"
    : draft
      ? "Publish"
      : "Unpublish";

  return (
    <>
      <ButtonLink
        href={`/dashboard/admin/courses/${course.id}`}
        size="sm"
        variant="outline"
        aria-label={`View details and lessons for ${course.title}`}
      >
        <Eye className="size-4" />
        Details &amp; lessons
      </ButtonLink>
      {updating === course.id ? (
        <span
          className="self-center whitespace-nowrap text-muted-foreground"
          role="status"
        >
          Updating…
        </span>
      ) : (
        <>
          <Button
            size="sm"
            variant="outline"
            disabled={updating !== null}
            onClick={() =>
              onStatusChange(course, draft ? "published" : "draft")
            }
          >
            {action}
          </Button>
          {!archived && (
            <Button
              size="sm"
              variant="destructive"
              disabled={updating !== null}
              onClick={() => onStatusChange(course, "archived")}
            >
              <Archive className="size-4" />
              Archive
            </Button>
          )}
        </>
      )}
    </>
  );
}

export default function AdminCourseTable({
  courses,
  updating,
  onStatusChange,
}: AdminCourseTableProps) {
  return (
    <>
      <ul
        role="list"
        aria-label="Courses"
        className="grid gap-4 sm:grid-cols-2 xl:hidden"
      >
        {courses.map((course) => (
          <li key={course.id} className="min-w-0">
            <Card className="h-full">
              <CardHeader className="flex items-start gap-3">
                <CourseThumbnail
                  key={course.thumbnail_url}
                  url={course.thumbnail_url}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <h2 className="text-base font-semibold wrap-anywhere">
                    {course.title}
                  </h2>
                  <p className="wrap-anywhere text-muted-foreground">
                    {course.instructor_name}
                  </p>
                </div>
                <CourseStatusBadge status={course.status} />
              </CardHeader>
              <CardContent className="flex-1">
                <dl className="grid grid-cols-3 gap-3">
                  <div>
                    <dt className="text-xs text-muted-foreground">Category</dt>
                    <dd className="wrap-anywhere">{course.category_name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Price</dt>
                    <dd>{priceFormat.format(Number(course.price))}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Level</dt>
                    <dd className="capitalize">{course.level}</dd>
                  </div>
                </dl>
              </CardContent>
              <CardFooter className="flex-wrap gap-2">
                <CourseActions
                  course={course}
                  updating={updating}
                  onStatusChange={onStatusChange}
                />
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-xl border bg-card xl:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              {[
                "Course",
                "Instructor",
                "Category",
                "Price",
                "Level",
                "Status",
              ].map((label) => (
                <th key={label} scope="col" className="p-4 font-medium">
                  {label}
                </th>
              ))}
              <th scope="col" className="p-4 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr
                key={course.id}
                className="border-b last:border-0 hover:bg-muted/30"
              >
                <th scope="row" className="p-4 font-medium">
                  <div className="flex min-w-40 items-center gap-3">
                    <CourseThumbnail
                      key={course.thumbnail_url}
                      url={course.thumbnail_url}
                    />
                    <span className="wrap-anywhere">{course.title}</span>
                  </div>
                </th>
                <td className="p-4">{course.instructor_name}</td>
                <td className="p-4">{course.category_name}</td>
                <td className="whitespace-nowrap p-4">
                  {priceFormat.format(Number(course.price))}
                </td>
                <td className="p-4 capitalize">{course.level}</td>
                <td className="p-4">
                  <CourseStatusBadge status={course.status} />
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <CourseActions
                      course={course}
                      updating={updating}
                      onStatusChange={onStatusChange}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
