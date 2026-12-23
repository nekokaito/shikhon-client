"use client";

import { useState } from "react";
import { Lock, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatCourseDuration,
  getYouTubeEmbedUrl,
  publicMediaUrl,
} from "@/lib/courses";
import type { PublicLesson } from "@/types/lesson";

function LessonPreview({ lesson }: { lesson: PublicLesson }) {
  const [failed, setFailed] = useState(false);
  const url = publicMediaUrl(lesson.video_url);

  if (!url) return <p role="status">This preview video is unavailable.</p>;

  const embedUrl = getYouTubeEmbedUrl(url);
  if (embedUrl) {
    return (
      <>
        <iframe
          src={embedUrl}
          title={`${lesson.title} preview`}
          className="aspect-video w-full rounded-xl bg-black"
          allow="encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <a
          href={url.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-medium text-primary underline"
        >
          Open preview at source
        </a>
      </>
    );
  }

  if (failed)
    return <p role="status">This preview video could not be played.</p>;

  return (
    <video
      src={url.href}
      aria-label={`${lesson.title} preview`}
      className="aspect-video w-full rounded-xl bg-black"
      controls
      playsInline
      preload="metadata"
      onError={() => setFailed(true)}
    />
  );
}

export default function CourseCurriculum({
  lessons,
}: {
  lessons: PublicLesson[];
}) {
  const [activePreview, setActivePreview] = useState<string | null>(null);

  return (
    <section aria-labelledby="course-curriculum">
      <h2
        id="course-curriculum"
        className="mb-4 text-2xl font-semibold tracking-tight"
      >
        Curriculum
      </h2>
      {lessons.length === 0 ? (
        <p className="rounded-xl border bg-muted/50 p-5 text-muted-foreground">
          This course has no lessons yet.
        </p>
      ) : (
        <ol className="divide-y overflow-hidden rounded-xl border bg-white">
          {lessons.map((lesson) => {
            const open = activePreview === lesson.id;
            return (
              <li key={lesson.id} className="p-4 sm:px-5">
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]">
                  {lesson.is_preview ? (
                    <Play aria-hidden="true" className="size-4 text-primary" />
                  ) : (
                    <Lock
                      aria-label="Locked lesson"
                      className="size-4 text-muted-foreground"
                    />
                  )}
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="min-w-0 font-medium wrap-break-word">
                      {lesson.title}
                    </span>
                    {lesson.is_preview && (
                      <Badge className="bg-violet-50 text-primary">
                        Free preview
                      </Badge>
                    )}
                  </div>
                  <span className="shrink-0 text-sm text-muted-foreground">
                    {formatCourseDuration(lesson.duration_seconds)}
                  </span>
                  {lesson.is_preview && (
                    <Button
                      variant="outline"
                      className="col-start-2 justify-self-start sm:col-start-4"
                      aria-expanded={open}
                      onClick={() => setActivePreview(open ? null : lesson.id)}
                    >
                      {open ? "Close preview" : "Watch preview"}
                    </Button>
                  )}
                </div>
                {lesson.is_preview && open && (
                  <div className="mt-4 space-y-3">
                    {lesson.description && (
                      <p className="text-sm text-muted-foreground">
                        {lesson.description}
                      </p>
                    )}
                    <LessonPreview lesson={lesson} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
