import { Badge, BookOpen, Lightbulb, Clock } from "lucide-react";

const features = [
  {
    title: "Explore",
    accent: "Courses",
    description: "Discover something new every day.",
    icon: BookOpen,
    color: "bg-secondary",
    pattern:
      "bg-[repeating-radial-gradient(circle,#6c4be7_0_4px,transparent_4px_10px)]",
  },
  {
    title: "Build real",
    accent: "Skills",
    description: "Turn your knowledge into practice.",
    icon: Lightbulb,
    color: "bg-primary text-white",
    pattern: "bg-secondary rounded-full rotate-45",
  },
  {
    title: "Learn at your",
    accent: "Own pace",
    description: "Your journey, your own schedule.",
    icon: Clock,
    color: "bg-accent",
    pattern:
      "bg-[radial-gradient(#ffffffaa_3px,transparent_3px)] bg-size-[14px_14px]",
  },
];

export default function Features() {
  return (
    <section
      aria-labelledby="features-title"
      className="relative mx-auto max-w-7xl px-6 py-16"
    >
      <div aria-hidden="true" data-feature-art className="pointer-events-none">
        <div className="absolute top-4 left-6 flex -rotate-18 -space-x-2 min-[1440px]:top-35 min-[1440px]:-left-16 min-[1536px]:-left-26 min-[1720px]:-left-47">
          {Array.from({ length: 5 }, (_, index) => (
            <span
              key={index}
              className="h-8 w-4 rotate-24 rounded-full bg-secondary min-[1440px]:h-12 min-[1440px]:w-5 min-[1536px]:h-16 min-[1536px]:w-6"
            />
          ))}
        </div>
        <Badge className="absolute top-3 right-6 size-9 rotate-12 fill-accent stroke-none min-[1440px]:top-24 min-[1440px]:-right-15 min-[1440px]:size-14 min-[1536px]:-right-26 min-[1536px]:size-18 min-[1720px]:-right-47" />
      </div>

      <h2
        id="features-title"
        className="mb-10 font-heading text-4xl font-bold md:text-5xl"
      >
        Learning made{" "}
        <span className="font-script font-normal text-primary">different.</span>
      </h2>

      <div className="grid gap-5 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className={`relative flex min-h-72 flex-col overflow-hidden rounded-4xl p-8 md:min-h-84 ${feature.color}`}
          >
            <div
              aria-hidden="true"
              className={`absolute -right-5 -top-5 size-32 ${feature.pattern}`}
            />

            <div className="relative flex flex-1 flex-col gap-5">
              <div className="grid size-14 place-items-center rounded-full bg-white/30">
                <feature.icon size={26} />
              </div>

              <h3 className="font-heading text-3xl font-bold">
                {feature.title}
                <br />
                <span className="font-script font-normal">
                  {feature.accent}
                </span>
              </h3>

              <p className="mt-auto text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
