"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { publicMediaUrl } from "@/lib/courses";
import type { CatalogCourse } from "@/types/course";

const portraitStyles = [
  "rounded-[45%_55%_43%_57%/52%_42%_58%_48%] bg-amber-300",
  "rounded-[53%_47%_56%_44%/42%_54%_46%_58%] bg-orange-100",
  "rounded-[42%_58%_47%_53%/54%_48%_52%_46%] bg-violet-300",
  "rounded-[55%_45%_57%_43%/49%_60%_40%_51%] bg-sky-200",
];

export default function FeaturedInstructors({
  courses,
  error,
}: {
  courses: CatalogCourse[] | null;
  error: boolean;
}) {
  const list = useRef<HTMLUListElement>(null);
  const instructors = new Map<
    string,
    { name: string; photo: string | null; categories: Set<string> }
  >();

  for (const course of courses ?? []) {
    if (course.status !== "published") continue;
    const photo = course.instructor_avatar_url ?? null;
    const instructor = instructors.get(course.instructor_id) ?? {
      name: course.instructor_name,
      photo,
      categories: new Set<string>(),
    };
    instructor.photo ??= photo;
    instructor.categories.add(course.category_name);
    instructors.set(course.instructor_id, instructor);
  }

  function scroll(direction: number) {
    if (!list.current) return;
    list.current.scrollBy({
      left: direction * list.current.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section
      id="instructors"
      aria-labelledby="instructors-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#6846de] px-6 pt-20 pb-24 text-white [clip-path:polygon(0_0,100%_3%,100%_100%,0_96%)] sm:pt-24 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-24 -z-10 h-36 w-20 rotate-12 rounded-full bg-violet-400/40"
      />

      <div className="mx-auto max-w-6xl text-center">
        <h2
          id="instructors-heading"
          className="font-heading text-4xl font-bold sm:text-5xl"
        >
          Meet your{" "}
          <span className="font-script font-normal text-amber-300">
            instructors.
          </span>
        </h2>

        {error ? (
          <p role="alert" className="mt-8">
            Could not load instructors.
          </p>
        ) : !courses ? (
          <p role="status" className="mt-8">
            Loading instructors…
          </p>
        ) : instructors.size === 0 ? (
          <p className="mt-8">
            Instructors will appear here when they publish a course.
          </p>
        ) : (
          <>
            <ul
              ref={list}
              aria-label="Featured instructors"
              className="mt-10 grid snap-x snap-mandatory auto-cols-[minmax(8rem,1fr)] grid-flow-col gap-5 overflow-x-auto pb-4 sm:auto-cols-[calc((100%-2.5rem)/3)] lg:auto-cols-[calc((100%-3.75rem)/4)]"
            >
              {[...instructors].map(
                ([id, { name, photo, categories }], index) => (
                  <li key={id} className="min-w-0 snap-start px-1 text-center">
                    <Avatar
                      className={`mx-auto aspect-square h-auto w-full max-w-44 overflow-hidden after:hidden ${portraitStyles[index % portraitStyles.length]}`}
                    >
                      <AvatarImage
                        src={publicMediaUrl(photo)?.href}
                        alt=""
                        className="rounded-none"
                      />
                      <AvatarFallback className="rounded-none bg-transparent font-heading text-4xl font-bold text-violet-950">
                        {name.trim().charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="mt-3 font-heading text-lg font-semibold wrap-anywhere">
                      {name}
                    </h3>
                    <p className="mt-1 text-sm wrap-anywhere text-violet-100">
                      {[...categories].join(" · ")}
                    </p>
                  </li>
                ),
              )}
            </ul>

            {instructors.size > 2 && (
              <div
                className={`mt-3 flex justify-center gap-3 ${instructors.size <= 4 ? "lg:hidden" : ""}`}
              >
                <button
                  type="button"
                  aria-label="Previous instructors"
                  onClick={() => scroll(-1)}
                  className="grid size-10 place-items-center rounded-full bg-white/15 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next instructors"
                  onClick={() => scroll(1)}
                  className="grid size-10 place-items-center rounded-full bg-white/15 hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
