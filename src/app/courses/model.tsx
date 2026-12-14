export interface CourseType {
    course_id?: number;
    course_name: string;
    department_name?: string;
    department_id?: number | '';
    course_fee: number;
    duration_months: number;
}