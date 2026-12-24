import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpen,
  CircleCheck,
  GraduationCap,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Shikhon",
  description:
    "Learn how Shikhon helps you find instructor-led courses, preview lessons, and study at your own pace.",
};

const steps = [
  {
    icon: BookOpen,
    title: "Find the right course",
    description:
      "Browse by topic and skill level to find a course that fits what you want to learn.",
  },
  {
    icon: PlayCircle,
    title: "Preview a lesson",
    description:
      "Look for lessons marked Preview to get a feel for the course and the instructor before you enroll.",
  },
  {
    icon: CircleCheck,
    title: "Learn at your pace",
    description:
      "Return to your courses from your dashboard and mark lessons complete as you go.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-14 px-6 py-10 sm:space-y-20 sm:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="space-y-5">
          <h1 className="font-heading text-5xl leading-tight font-bold tracking-tight sm:text-6xl">
            About{" "}
            <span className="font-script font-normal text-primary">
              Shikhon
            </span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            Shikhon brings instructor-led courses into one place, so you can
            explore a new subject, build a practical skill, and keep track of
            your progress.
          </p>
          <ButtonLink href="/courses" size="lg" className="rounded-full">
            Explore courses <ArrowUpRight aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="rounded-[2.25rem] bg-violet-200 pr-2 pb-3">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary p-6 text-white sm:p-9">
            <Sparkles
              aria-hidden="true"
              className="absolute -right-5 -bottom-7 -z-10 size-44 rotate-12 text-white/15"
            />
            <span className="mb-6 grid size-14 place-items-center rounded-2xl bg-accent text-slate-950">
              <GraduationCap aria-hidden="true" className="size-8" />
            </span>
            <h2 className="font-heading text-3xl font-bold">Our mission</h2>
            <p className="mt-3 max-w-md leading-relaxed text-white/90">
              We want it to be easier to start learning something new. Clear
              course outlines, previews, and self-paced lessons help you choose
              confidently and make time to learn.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-learning" className="space-y-6">
        <h2
          id="about-learning"
          className="font-heading text-3xl font-bold sm:text-4xl"
        >
          How learning works
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-3xl border border-violet-100 bg-violet-50/60 p-5 sm:p-6"
            >
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-white text-primary">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-heading text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-violet-100 p-5 sm:p-8">
        <div className="space-y-2">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Who you’ll learn from
          </h2>
          <p className="max-w-xl text-slate-600">
            Meet instructors with published courses on Shikhon and see the
            topics they teach.
          </p>
        </div>
        <ButtonLink
          href="/#instructors"
          variant="outline"
          className="rounded-full"
        >
          Meet the instructors <ArrowUpRight aria-hidden="true" />
        </ButtonLink>
      </section>
    </main>
  );
}
