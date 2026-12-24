import { Sparkles, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function Mission() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-primary px-6 py-24 text-center text-white"
    >
      <Sparkles
        aria-hidden="true"
        className="absolute left-10 top-10 size-16 text-accent"
      />

      <div className="relative mx-auto max-w-4xl space-y-8">
        <h2 className="font-heading text-4xl font-extrabold leading-tight md:text-6xl">
          We believe everyone deserves the joy of{" "}
          <span className="font-script text-accent">creative learning.</span>
        </h2>

        <p className="mx-auto max-w-lg text-white/80">
          Learn something new. Build your confidence. Create your future.
        </p>

        <ButtonLink
          href="/courses"
          size="lg"
          className="rounded-full bg-accent text-black hover:bg-accent/90"
        >
          Start learning
          <ArrowUpRight size={18} />
        </ButtonLink>
      </div>
    </section>
  );
}
