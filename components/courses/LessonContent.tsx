import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import LessonPlayer from "@/components/courses/LessonPlayer";
import type { EnrolledLesson } from "@/types/lesson";

interface Props {
  lesson: EnrolledLesson;
  selected: number;
  total: number;
  saving: boolean;
  onComplete: () => void;
  onSelect: (index: number) => void;
}

export default function LessonContent({
  lesson,
  selected,
  total,
  saving,
  onComplete,
  onSelect,
}: Props) {
  return (
    <div className="min-w-0 space-y-5">
      <LessonPlayer
        key={lesson.id}
        url={lesson.video_url}
        title={lesson.title}
      />

      <div>
        <p className="text-sm text-muted-foreground">
          Lesson {selected + 1} of {total}
        </p>

        <h1 className="mt-2 text-2xl font-bold">{lesson.title}</h1>

        <p className="mt-3 whitespace-pre-wrap text-muted-foreground">
          {lesson.description}
        </p>
      </div>

      <Button
        onClick={onComplete}
        disabled={saving || lesson.is_completed}
        variant={lesson.is_completed ? "outline" : "default"}
      >
        <CheckCircle />

        {lesson.is_completed
          ? "Completed"
          : saving
            ? "Saving..."
            : "Mark as Completed"}
      </Button>

      <div className="flex justify-between gap-3">
        <Button
          variant="outline"
          disabled={selected === 0}
          onClick={() => onSelect(selected - 1)}
        >
          <ChevronLeft />
          Previous
        </Button>

        <Button
          disabled={selected === total - 1}
          onClick={() => onSelect(selected + 1)}
        >
          Next Lesson
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
