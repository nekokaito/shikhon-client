"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";

import CourseCard from "@/components/courses/CourseCard";
import CourseFilters, {
  defaultCourseFilters,
} from "@/components/courses/CourseFilters";
import CourseLoading from "@/components/courses/CourseLoading";
import { Button } from "@/components/ui/button";

import type { Category, CourseCatalog } from "@/types/course";

export default function CoursesPage() {
  const [query, setQuery] = useState({
    ...defaultCourseFilters,
    page: 1,
  });

  const [catalog, setCatalog] = useState<CourseCatalog | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load categories
  useEffect(() => {
    api
      .get<Category[]>("/categories")
      .then(({ data }) => setCategories(data))
      .catch(() => setError("Failed to load categories"));
  }, []);

  // Load courses whenever filters change
  useEffect(() => {
    const controller = new AbortController();

    api
      .get<CourseCatalog>("/courses", {
        params: query,
        signal: controller.signal,
      })
      .then(({ data }) => setCatalog(data))
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Failed to load courses");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [query]);

  function changeQuery(next: typeof query) {
    setLoading(true);
    setError("");
    setQuery(next);
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-5 py-10">
      <h1 className="text-4xl font-semibold">Courses</h1>

      <CourseFilters
        filters={query}
        categories={categories}
        onChange={(field, value) =>
          changeQuery({ ...query, [field]: value, page: 1 })
        }
        onClear={() => changeQuery({ ...defaultCourseFilters, page: 1 })}
      />

      {error && (
        <p role="alert" className="text-red-500">
          {error}
        </p>
      )}

      {loading ? (
        <CourseLoading />
      ) : (
        catalog && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {catalog.courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            {!catalog.courses.length && (
              <p className="py-10 text-center">No courses found.</p>
            )}

            {catalog.totalPages > 1 && (
              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  disabled={query.page === 1}
                  onClick={() =>
                    changeQuery({ ...query, page: query.page - 1 })
                  }
                >
                  Previous
                </Button>

                <span>
                  Page {query.page} of {catalog.totalPages}
                </span>

                <Button
                  variant="outline"
                  disabled={query.page >= catalog.totalPages}
                  onClick={() =>
                    changeQuery({ ...query, page: query.page + 1 })
                  }
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )
      )}
    </main>
  );
}
