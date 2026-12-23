"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { publicMediaUrl } from "@/lib/courses";

export default function CourseThumbnail({
  url,
  previewUrl,
  alt = "",
}: {
  url: string | null;
  previewUrl?: string;
  alt?: string;
}) {
  const src = previewUrl ?? publicMediaUrl(url)?.href;
  const [failedImage, setFailedImage] = useState<string>();

  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden bg-violet-50">
      {src && failedImage !== src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-cover"
          onError={() => setFailedImage(src)}
        />
      ) : (
        <BookOpen aria-hidden="true" className="size-10 text-primary/60" />
      )}
    </div>
  );
}
