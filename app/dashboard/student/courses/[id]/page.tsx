"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isAxiosError } from "axios";
import { toast } from "sonner";

import api from "@/lib/axios";
import { ButtonLink } from "@/components/ui/button";
import LessonContent from "@/components/courses/LessonContent";
import LessonSidebar from "@/components/courses/LessonSidebar";
import type { EnrolledLesson } from "@/types/lesson";
import LoadingSpinner from "@/components/dashboard/LoadingSpinner";

export default function LearningPage() {
  const { id } = useParams<{ id: string }>();

  return <CourseLearning key={id} courseId={id} />;
}

function CourseLearning({ courseId }: { courseId: string }) {
  const [lessons, setLessons] = useState<EnrolledLesson[]>([]);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadLessons() {
      try {
        const { data } = await api.get<EnrolledLesson[]>(
          `/lessons/learn/${courseId}`,
          { signal: controller.signal },
        );

        if (!controller.signal.aborted) {
          setLessons(data);
        }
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

  async function markCompleted() {
    if (!lesson || lesson.is_completed || saving) return;

    setSaving(true);

    try {
      await api.patch(`/lessons/${lesson.id}/complete`);

      setLessons((previous) =>
        previous.map((item) =>
          item.id === lesson.id ? { ...item, is_completed: true } : item,
        ),
      );

      toast.success("Lesson completed!");
    } catch {
      toast.error("Failed to save progress");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <ButtonLink href="/dashboard/student/courses" variant="outline">
        <ArrowLeft />
        My Courses
      </ButtonLink>

      {loading ? (
        <LoadingSpinner />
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
          <LessonContent
            lesson={lesson}
            selected={selected}
            total={lessons.length}
            saving={saving}
            onComplete={markCompleted}
            onSelect={setSelected}
          />

          <LessonSidebar
            lessons={lessons}
            selected={selected}
            onSelect={setSelected}
          />
        </div>
      )}
    </div>
  );
}
