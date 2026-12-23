export interface LessonFormData {
  title: string;
  description: string;
  video_url: string;
  duration_seconds: number;
  position: number;
  is_preview: boolean;
}

export interface Lesson extends Omit<LessonFormData, "description"> {
  id: string;
  course_id: string;
  description: string | null;
}

export interface PublicLesson extends Omit<Lesson, "course_id" | "video_url"> {
  video_url: string | null;
}

export interface EnrolledLesson extends Lesson {
  is_completed: boolean;
}
