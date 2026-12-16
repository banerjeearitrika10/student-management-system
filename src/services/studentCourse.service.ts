import { StudentCourse, StudentCourseFormData, StudentOption, CourseOption } from "../app/enrollments/model";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_BACKEND_URL is not configured');
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    cache: 'no-store'
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Something went wrong');
  }

  return result.data;
}

export const getStudentCourses = () =>
  apiRequest<StudentCourse[]>('/api/enrollments');

export const getStudentCourseById = (id: number) =>
  apiRequest<StudentCourse>(`/api/enrollments/${id}`);

export const createStudentCourse = (
  data: StudentCourseFormData
) =>
  apiRequest<StudentCourse>('/api/enrollments', {
    method: 'POST',
    body: JSON.stringify(data)
  });

export const updateStudentCourse = (
  id: number,
  data: StudentCourseFormData
) =>
  apiRequest<StudentCourse>(`/api/enrollments/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  });

export const deleteStudentCourse = (id: number) =>
  apiRequest<StudentCourse>(`/api/enrollments/${id}`, {
    method: 'DELETE'
  });

export const getStudentsForEnrollment = () =>
  apiRequest<StudentOption[]>('/api/students');

export const getCoursesForEnrollment = () =>
  apiRequest<CourseOption[]>('/api/courses');
