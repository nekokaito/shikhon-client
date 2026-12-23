import ProtectedRoute from "@/components/dashboard/ProtectedRoute";

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute role="instructor">{children}</ProtectedRoute>;
}
