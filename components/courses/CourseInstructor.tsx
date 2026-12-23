"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { courseAvatarUrl, publicMediaUrl } from "@/lib/courses";

export default function CourseInstructor({
  name,
  photo = null,
}: {
  name: string;
  photo?: string | null;
}) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const original = publicMediaUrl(photo)?.href;
  const optimized = courseAvatarUrl(photo);
  const src = optimized === failedUrl ? original : optimized;

  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar>
        {src && (
          <AvatarImage
            key={src}
            src={src}
            alt=""
            onLoadingStatusChange={(status) => {
              if (status === "error" && src !== original) setFailedUrl(src);
            }}
          />
        )}
        <AvatarFallback className="bg-muted font-semibold text-primary">
          {name.trim().slice(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <span className="text-sm font-medium wrap-anywhere">{name}</span>
    </div>
  );
}
