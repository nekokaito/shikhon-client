import { PlayCircle, CheckCircle } from "lucide-react";

import { formatCourseDuration } from "@/lib/courses";
import type { EnrolledLesson } from "@/types/lesson";

interface Props {
  lessons: EnrolledLesson[];
  selected: number;
  onSelect: (index: number) => void;
}

export default function LessonSidebar({ lessons, selected, onSelect }: Props) {
  const completedCount = lessons.filter((lesson) => lesson.is_completed).length;

  const progress = lessons.length
    ? Math.round((completedCount / lessons.length) * 100)
    : 0;

  return (
    <aside className="h-fit overflow-hidden rounded-2xl border bg-white">
      <div className="border-b p-5">
        <h2 className="text-lg font-semibold">Course Content</h2>

        <div className="mt-3 space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {completedCount} of {lessons.length} completed
            </span>

            <span>{progress}%</span>
          </div>

          <progress
            value={progress}
            max={100}
            aria-label="Course completion"
            className="h-2 w-full overflow-hidden rounded-full
              [&::-webkit-progress-bar]:bg-violet-100
              [&::-webkit-progress-value]:bg-primary
              [&::-moz-progress-bar]:bg-primary"
          />

          {lessons.length > 0 && completedCount === lessons.length && (
            <p className="flex items-center gap-2 text-sm font-medium text-green-600">
              <CheckCircle className="size-4" />
              Course completed!
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1 p-2">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.id}
            type="button"
            aria-current={selected === index}
            onClick={() => onSelect(index)}
            className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
              selected === index
                ? "bg-primary/10 text-primary"
                : "hover:bg-muted"
            }`}
          >
            {lesson.is_completed ? (
              <CheckCircle className="size-5 shrink-0 text-green-600" />
            ) : (
              <PlayCircle className="size-5 shrink-0" />
            )}

            <div className="min-w-0">
              <p className="text-sm font-medium wrap-break-word">
                {index + 1}. {lesson.title}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {formatCourseDuration(lesson.duration_seconds)}
              </p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
