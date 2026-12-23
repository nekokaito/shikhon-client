export interface LessonFormData {
  title: string;
  description: string;
  video_url: string;
  duration_seconds: number;
  position: number;
  is_preview: boolean;
}

export interface Lesson extends LessonFormData {
  id: number;
  course_id: number;
}
