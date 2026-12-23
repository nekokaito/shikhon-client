import CourseForm from "@/components/dashboard/CourseForm";

export default function CreateCoursePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Create Course</h1>

        <p className="mt-1 text-sm text-slate-500">
          Add the information about your course.
        </p>
      </div>

      <CourseForm />
    </div>
  );
}
