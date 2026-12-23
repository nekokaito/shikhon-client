import { ArrowUpRight, Sparkles } from "lucide-react";
import { FaPython, FaReact } from "react-icons/fa";
import { RiOpenaiFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";
import { ButtonLink } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-7xl px-5 pt-14 pb-12 text-center sm:px-8 sm:pt-20 lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto max-w-2xl xl:max-w-3xl">
        <h1
          id="hero-title"
          className="font-heading text-[clamp(2rem,9vw,3rem)] leading-tight font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          Build what&rsquo;s{" "}
          <span className="font-script font-normal text-primary underline decoration-secondary decoration-4 underline-offset-8">
            next.
          </span>{" "}
          <span className="block">
            Learn by{" "}
            <span className="font-script font-normal text-yellow-500 underline decoration-accent decoration-4 underline-offset-8">
              doing.
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-md leading-relaxed text-pretty text-slate-600 sm:text-lg">
          Learn React, Next.js, and modern web development by building projects.
        </p>

        <ButtonLink
          href="/register"
          size="lg"
          className="mt-8 h-12 gap-3 rounded-full px-5 font-bold shadow-lg shadow-violet-200"
        >
          Get started
          <span className="grid size-7 place-items-center rounded-full bg-white text-primary">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </ButtonLink>
      </div>

      <ul
        aria-label="Featured skills"
        className="mx-auto mt-9 grid w-fit grid-cols-2 gap-3 min-[380px]:gap-5 lg:mt-0"
      >
        <li className="grid size-20 -rotate-8 place-content-center justify-items-center gap-1 rounded-3xl bg-secondary font-bold text-violet-950 min-[380px]:size-24 sm:size-28 lg:absolute lg:top-24 lg:left-8 xl:left-14">
          <FaReact
            role="img"
            aria-label="React"
            className="size-14 animate-spin text-violet-800 [animation-duration:5s] min-[380px]:size-16"
          />
        </li>
        <li className="grid size-20 rotate-8 place-items-center rounded-3xl bg-accent motion-safe:animate-hero-float min-[380px]:size-24 sm:size-28 lg:absolute lg:top-52 lg:right-8 xl:top-60 xl:right-14">
          <FaPython
            role="img"
            aria-label="Python"
            className="size-14 text-amber-950 min-[380px]:size-16"
          />
        </li>
        <li className="mt-2 grid size-20 rotate-6 place-items-center rounded-3xl bg-emerald-100 [--hero-float-delay:-1.5s] motion-safe:animate-hero-float min-[380px]:size-24 sm:size-28 lg:absolute lg:top-60 lg:left-8 xl:left-14">
          <RiOpenaiFill
            role="img"
            aria-label="ChatGPT"
            className="size-14 text-emerald-800 min-[380px]:size-16"
          />
        </li>
        <li className="grid size-20 -rotate-6 place-items-center rounded-3xl bg-sky-100 [--hero-float-delay:-3s] motion-safe:animate-hero-float min-[380px]:size-24 sm:size-28 lg:absolute lg:top-16 lg:right-12 xl:top-20 xl:right-20">
          <SiTypescript
            role="img"
            aria-label="TypeScript"
            className="size-14 text-sky-700 min-[380px]:size-16"
          />
        </li>
      </ul>

      <ul
        aria-label="Developer hashtags"
        className="group mx-auto mt-8 flex w-fit items-center gap-0 text-sm whitespace-nowrap transition-[gap] hover:gap-2 *:px-2.5 *:py-1.5 *:transition-[border-radius,rotate] hover:*:rounded-full motion-reduce:transition-none motion-reduce:*:transition-none sm:*:px-3.5 lg:mt-12"
      >
        <li className="rounded-l-full bg-secondary text-violet-950 group-hover:-rotate-6">
          #webdev
        </li>
        <li className="bg-violet-100 text-violet-950 group-hover:rotate-3">
          #buildinpublic
        </li>
        <li className="rounded-r-full bg-accent text-amber-950 group-hover:-rotate-4">
          #shipit
        </li>
      </ul>

      <Sparkles
        aria-hidden="true"
        className="absolute bottom-25 left-14 hidden size-10 text-primary lg:block xl:left-28"
      />
    </section>
  );
}
