import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Users,
  Layers,
  CreditCard,
  UserRound,
} from "lucide-react";

export const dashboardLinks = {
  student: [
    {
      name: "Overview",
      href: "/dashboard/student",
      icon: LayoutDashboard,
    },
    {
      name: "My Courses",
      href: "/dashboard/student/courses",
      icon: BookOpen,
    },
    {
      name: "Payments",
      href: "/dashboard/student/payments",
      icon: CreditCard,
    },
    {
      name: "Profile",
      href: "/dashboard/student/profile",
      icon: UserRound,
    },
  ],

  instructor: [
    {
      name: "Overview",
      href: "/dashboard/instructor",
      icon: LayoutDashboard,
    },
    {
      name: "My Courses",
      href: "/dashboard/instructor/courses",
      icon: BookOpen,
    },
    {
      name: "Create Course",
      href: "/dashboard/instructor/courses/create",
      icon: PlusCircle,
    },
    {
      name: "Profile",
      href: "/dashboard/instructor/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      name: "Overview",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Users",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      name: "Courses",
      href: "/dashboard/admin/courses",
      icon: BookOpen,
    },
    {
      name: "Categories",
      href: "/dashboard/admin/categories",
      icon: Layers,
    },
    {
      name: "Payments",
      href: "/dashboard/admin/payments",
      icon: CreditCard,
    },
  ],
};
