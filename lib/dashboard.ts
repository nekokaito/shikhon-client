import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Users,
  Layers,
  CreditCard,
  UserRound,
  type LucideIcon,
} from "lucide-react";

type Role = "student" | "instructor" | "admin";

function createLink(name: string, href: string, icon: LucideIcon) {
  return { name, href, icon };
}

function createDashboardLinks(role: Role) {
  const base = `/dashboard/${role}`;

  const overview = createLink("Overview", base, LayoutDashboard);
  const courses = createLink("My Courses", `${base}/courses`, BookOpen);
  const payments = createLink("Payments", `${base}/payments`, CreditCard);
  const profile = createLink("Profile", "/dashboard/profile", UserRound);

  const roleLinks = {
    student: [courses, payments],

    instructor: [
      courses,
      createLink("Create Course", `${base}/courses/create`, PlusCircle),
    ],

    admin: [
      createLink("Users", `${base}/users`, Users),
      createLink("Courses", `${base}/courses`, BookOpen),
      createLink("Categories", `${base}/categories`, Layers),
      payments,
    ],
  };

  return [overview, ...roleLinks[role], profile];
}

export const dashboardLinks = {
  student: createDashboardLinks("student"),
  instructor: createDashboardLinks("instructor"),
  admin: createDashboardLinks("admin"),
};
