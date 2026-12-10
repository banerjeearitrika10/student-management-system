export interface StudentType {
    stu_id?: number;
    first_name: string;
    last_name: string;
    email: string;
    date_of_birth: string;
    department_name?: string;
    department_id?: number | '';
}