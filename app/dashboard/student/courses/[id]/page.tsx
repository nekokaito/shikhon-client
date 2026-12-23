"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import { isAxiosError } from "axios";

import api from "@/lib/axios";
import { Button, ButtonLink } from "@/components/ui/button";
import LessonPlayer from "@/components/courses/LessonPlayer";
import { formatCourseDuration } from "@/lib/courses";
import type { Lesson } from "@/types/lesson";

export default function LearningPage() {
  const { id } = useParams<{ id: string }>();

  return <CourseLearning key={id} courseId={id} />;
}

function CourseLearning({ courseId }: { courseId: string }) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadLessons() {
      try {
        const { data } = await api.get<Lesson[]>(`/lessons/learn/${courseId}`, {
          signal: controller.signal,
        });

        setLessons(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          isAxiosError(error) && error.response?.status === 403
            ? "You are not enrolled in this course."
            : "Failed to load lessons.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadLessons();

    return () => controller.abort();
  }, [courseId]);

  const lesson = lessons[selected];

  return (
    <div className="space-y-6">
      <ButtonLink href="/dashboard/student/courses" variant="outline">
        <ArrowLeft />
        My Courses
      </ButtonLink>

      {loading ? (
        <p>Loading lessons...</p>
      ) : error ? (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      ) : !lesson ? (
        <div className="rounded-xl border p-10 text-center">
          No lessons available yet.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Video and lesson details */}
          <div className="min-w-0 space-y-5">
            <LessonPlayer
              key={lesson.id}
              url={lesson.video_url}
              title={lesson.title}
            />

            <div>
              <p className="text-sm text-muted-foreground">
                Lesson {selected + 1} of {lessons.length}
              </p>

              <h1 className="mt-2 text-2xl font-bold">{lesson.title}</h1>

              <p className="mt-3 whitespace-pre-wrap text-muted-foreground">
                {lesson.description}
              </p>
            </div>

            <div className="flex justify-between gap-3">
              <Button
                variant="outline"
                disabled={selected === 0}
                onClick={() => setSelected(selected - 1)}
              >
                <ChevronLeft />
                Previous
              </Button>

              <Button
                disabled={selected === lessons.length - 1}
                onClick={() => setSelected(selected + 1)}
              >
                Next Lesson
                <ChevronRight />
              </Button>
            </div>
          </div>

          {/* Lesson sidebar */}
          <aside className="h-fit overflow-hidden rounded-2xl border bg-white">
            <div className="border-b p-5">
              <h2 className="text-lg font-semibold">Course Content</h2>

              <p className="text-sm text-muted-foreground">
                {lessons.length} lessons
              </p>
            </div>

            <div className="space-y-1 p-2">
              {lessons.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-current={selected === index}
                  onClick={() => setSelected(index)}
                  className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
                    selected === index
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-muted"
                  }`}
                >
                  <PlayCircle className="size-5 shrink-0" />

                  <div className="min-w-0">
                    <p className="text-sm font-medium wrap-break-word">
                      {index + 1}. {item.title}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatCourseDuration(item.duration_seconds)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
