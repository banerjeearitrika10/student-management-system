
export interface StudentCourse {
  student_course_id: number;
  stu_id: number;
  course_id: number;
  enrollment_date: string;
  created_at: string;
  updated_at: string;
  first_name?: string;
  last_name?: string;
  course_name?: string;
}

export interface StudentCourseFormData {
  stu_id: number | '';
  course_id: number | '';
  enrollment_date: string;
}

export interface StudentOption {
  stu_id: number;
  first_name: string;
  last_name: string;
}

export interface CourseOption {
  course_id: number;
  course_name: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
