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

export interface CatalogCourse extends Course {
  instructor_name: string;
  instructor_avatar_url?: string | null;
  category_name: string;
}

export type AdminCourse = Omit<CatalogCourse, "instructor_avatar_url">;

export interface CourseDetails extends CatalogCourse {
  lesson_count?: number;
  duration_seconds?: number;
}

export interface CourseCatalog {
  courses: CatalogCourse[];
  total: number;
  page: number;
  totalPages: number;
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

export interface EnrolledCourse extends Course {
  instructor_name: string;
  enrolled_at: string;
}
