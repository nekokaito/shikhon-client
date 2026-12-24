import Link from "next/link";
import GuestOnly from "@/components/auth/GuestOnly";
import {
  BookOpen,
  GraduationCap,
  Lightbulb,
  Pencil,
  Sparkle,
} from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GuestOnly>
      <main className="grid min-h-dvh place-items-center bg-violet-50/70 px-3 py-4 text-slate-950 [--primary:#6942d9] sm:px-8 sm:py-8">
        <div className="grid w-full max-w-6xl rounded-4xl border border-violet-100 bg-white p-2 shadow-xl shadow-violet-950/5 sm:p-3 lg:min-h-168 lg:grid-cols-2">
          <div className="hidden flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-primary px-10 py-11 text-white lg:flex xl:px-14">
            <div>
              <p className="text-5xl leading-tight font-semibold tracking-tight xl:text-6xl">
                Make room for{" "}
                <span className="font-script font-normal text-amber-300">
                  curiosity.
                </span>
              </p>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-violet-100">
                Explore courses, build skills, and find something new to learn.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto grid h-76 w-full max-w-96 place-items-center"
            >
              <div className="absolute size-72 rounded-full border border-violet-400/60" />
              <div className="absolute size-60 rounded-full border border-violet-400/60" />
              <div className="grid size-46 rotate-6 place-items-center rounded-[2.75rem] bg-amber-300 text-violet-950 shadow-xl shadow-violet-950/20">
                <BookOpen className="size-24" strokeWidth={1.4} />
              </div>
              <div className="absolute top-9 right-2 grid size-20 rotate-12 place-items-center rounded-3xl bg-violet-200 text-violet-900 shadow-lg shadow-violet-950/15">
                <Lightbulb className="size-9" strokeWidth={1.6} />
              </div>
              <div className="absolute bottom-6 left-2 grid size-20 -rotate-12 place-items-center rounded-3xl bg-white text-violet-800 shadow-lg shadow-violet-950/15">
                <Pencil className="size-9" strokeWidth={1.6} />
              </div>
              <Sparkle className="absolute top-9 left-7 size-9 fill-amber-300 text-amber-300" />
              <Sparkle className="absolute right-6 bottom-8 size-6 fill-violet-200 text-violet-200" />
            </div>
          </div>

          <div className="flex min-w-0 flex-col px-4 py-5 sm:px-9 sm:py-7 lg:px-10">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2.5 rounded-lg text-xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
                <GraduationCap aria-hidden="true" className="size-5" />
              </span>
              Shikhon
            </Link>

            <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-8 lg:pt-5 lg:pb-3">
              {children}
            </div>
          </div>
        </div>
      </main>
    </GuestOnly>
  );
}
