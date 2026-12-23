export type CourseLevel = "beginner" | "intermediate" | "advanced";

export type CourseStatus = "draft" | "published" | "archived";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Course {
  id: string;
  instructor_id: string;
  category_id: Category["id"];
  title: string;
  slug: string;
  description: string;
  thumbnail_url: string | null;
  price: number | string;
  level: CourseLevel;
  status: CourseStatus;
  created_at: string;
}

export interface AdminCourse extends Course {
  instructor_name: string;
  category_name: string;
}

export interface CourseFormData {
  title: string;
  slug: string;
  description: string;
  category_id: Category["id"];
  thumbnail_url: string | null;
  price: number;
  level: CourseLevel;
  status: CourseStatus;
}
