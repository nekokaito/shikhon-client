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
