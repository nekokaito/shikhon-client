"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Plus, Pencil, Trash2, PlayCircle } from "lucide-react";
import { toast } from "sonner";

import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import LessonForm from "@/components/dashboard/LessonForm";
import type { Lesson } from "@/types/lesson";

export default function InstructorLessonsPage() {
  const { id } = useParams<{ id: string }>();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Lesson | undefined>();
  const [deleting, setDeleting] = useState<Lesson["id"] | null>(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLessons() {
      setLoading(true);
      setError(false);

      try {
        const { data } = await api.get<Lesson[]>(`/lessons/manage/${id}`, {
          signal: controller.signal,
        });

        setLessons(data);
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadLessons();

    return () => controller.abort();
  }, [id, refresh]);

  function addLesson() {
    setEditing(undefined);
    setShowForm(true);
  }

  function editLesson(lesson: Lesson) {
    setEditing(lesson);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditing(undefined);
  }

  function handleSuccess() {
    closeForm();
    setRefresh((value) => value + 1);
  }

  async function deleteLesson(lessonId: Lesson["id"]) {
    if (!window.confirm("Permanently delete this lesson?")) {
      return;
    }

    setDeleting(lessonId);

    try {
      await api.delete(`/lessons/${lessonId}`);

      setLessons((current) =>
        current.filter((lesson) => lesson.id !== lessonId),
      );

      toast.success("Lesson deleted");
    } catch {
      toast.error("Failed to delete lesson");
    } finally {
      setDeleting(null);
    }
  }

  const totalDuration = lessons.reduce(
    (total, lesson) => total + lesson.duration_seconds,
    0,
  );

  const previewCount = lessons.filter((lesson) => lesson.is_preview).length;

  const nextPosition =
    Math.max(0, ...lessons.map((lesson) => lesson.position)) + 1;

  return (
    <div className="space-y-6">
      <ButtonLink href="/dashboard/instructor/courses" variant="ghost">
        <ArrowLeft className="size-4" />
        Back to courses
      </ButtonLink>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Manage lessons</h1>
          <p className="text-sm text-muted-foreground">
            Create and organize your course content.
          </p>
        </div>

        <Button
          onClick={addLesson}
          disabled={loading || error || showForm || deleting !== null}
        >
          <Plus className="size-4" />
          Add lesson
        </Button>
      </div>

      {loading ? (
        <p className="py-12 text-center text-muted-foreground">
          Loading lessons...
        </p>
      ) : error ? (
        <div className="space-y-3 py-12 text-center">
          <p>Failed to load lessons.</p>
          <Button
            variant="outline"
            onClick={() => setRefresh((value) => value + 1)}
          >
            Try again
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border bg-white p-4">
              <p className="text-sm text-muted-foreground">Total lessons</p>
              <p className="mt-2 text-2xl font-semibold">{lessons.length}</p>
            </div>

            <div className="rounded-xl border bg-white p-4">
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="mt-2 text-2xl font-semibold">
                {Math.floor(totalDuration / 60)}m
              </p>
            </div>

            <div className="rounded-xl border bg-white p-4">
              <p className="text-sm text-muted-foreground">Free previews</p>
              <p className="mt-2 text-2xl font-semibold">{previewCount}</p>
            </div>
          </div>

          {showForm && (
            <div className="space-y-5 rounded-xl border bg-white p-5">
              <h2 className="text-lg font-semibold">
                {editing ? "Edit lesson" : "Add new lesson"}
              </h2>

              <LessonForm
                key={editing?.id ?? "new"}
                courseId={id}
                lesson={editing}
                nextPosition={nextPosition}
                onSuccess={handleSuccess}
                onCancel={closeForm}
              />
            </div>
          )}

          <div className="overflow-hidden rounded-xl border bg-white">
            <h2 className="border-b p-4 font-semibold">Course curriculum</h2>

            {lessons.length === 0 ? (
              <div className="space-y-2 p-12 text-center">
                <PlayCircle className="mx-auto size-10 text-muted-foreground" />
                <h3 className="font-medium">No lessons yet</h3>
                <p className="text-sm text-muted-foreground">
                  Add your first lesson to this course.
                </p>
              </div>
            ) : (
              <div className="divide-y">
                {lessons.map((lesson) => (
                  <div key={lesson.id} className="flex items-center gap-4 p-4">
                    <span className="rounded-full bg-primary p-3 text-white">
                      <PlayCircle className="size-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium">
                        {lesson.position}. {lesson.title}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {Math.floor(lesson.duration_seconds / 60)}m{" "}
                        {lesson.duration_seconds % 60}s{" · "}
                        {lesson.is_preview
                          ? "Free preview"
                          : "Enrolled students"}
                      </p>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Edit ${lesson.title}`}
                      onClick={() => editLesson(lesson)}
                      disabled={showForm || deleting !== null}
                    >
                      <Pencil className="size-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${lesson.title}`}
                      onClick={() => deleteLesson(lesson.id)}
                      disabled={showForm || deleting !== null}
                      className="text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
