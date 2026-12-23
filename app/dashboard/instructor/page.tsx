import { Presentation } from "lucide-react";

export default function InstructorDashboard() {
  return (
    <div className="rounded-3xl border border-violet-100 bg-white p-5 sm:p-8">
      <span className="mb-4 grid size-11 place-items-center rounded-xl bg-violet-100 text-primary">
        <Presentation aria-hidden="true" className="size-5" />
      </span>
      <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        Instructor Overview
      </h1>

      <p className="mt-2 text-slate-500">Continue your learning journey.</p>
    </div>
  );
}
