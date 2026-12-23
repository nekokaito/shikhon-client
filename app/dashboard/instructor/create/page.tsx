import { redirect } from "next/navigation";

export default function LegacyCreateCoursePage() {
  redirect("/dashboard/instructor/courses/create");
}
