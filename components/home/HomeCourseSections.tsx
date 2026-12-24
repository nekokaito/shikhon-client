"use client";

import { useEffect, useState } from "react";
import FeaturedCourses from "./FeaturedCourses";
import FeaturedInstructors from "./FeaturedInstructors";
import api from "@/lib/axios";
import type { CatalogCourse, CourseCatalog } from "@/types/course";

export default function HomeCourseSections() {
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
          if (!controller.signal.aborted) setCourses(data.courses);
        },
        () => {
          if (!controller.signal.aborted) setError(true);
        },
      );
    return () => controller.abort();
  }, []);

  return (
    <>
      <FeaturedInstructors courses={courses} error={error} />
      <FeaturedCourses courses={courses} error={error} />
    </>
  );
}
