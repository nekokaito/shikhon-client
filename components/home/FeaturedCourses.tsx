import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function FeaturedCourses() {
  return (
    <section id="courses" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Find your next{" "}
            <span className="font-script font-normal text-primary">skill.</span>
          </h2>

          <p className="mt-3 text-slate-600">
            Explore courses that match your interests.
          </p>
        </div>

        <ButtonLink href="/courses" variant="outline" className="rounded-full">
          View all courses
          <ArrowUpRight size={18} />
        </ButtonLink>
      </div>

      {/* Real course cards will be added here. */}
    </section>
  );
}
