import { Pagination } from "../model/pagination.model";


const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;



interface StudentApiResponse {
    success: boolean;
    message: string;
    data: any;
    pagination: Pagination;
}

const getApiUrl = () => {
    if (!API_URL) {
        throw new Error("BACKEND_URL is not configured");
    }

    return API_URL;
};

const apiRequest = async (
    endpoint: string,
    options: RequestInit = {}
): Promise<StudentApiResponse> => {

    const response = await fetch(`${getApiUrl()}${endpoint}`, {
        ...options,
        cache: "no-store",
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
};

export const getAllStudents = (
    page = 0,
    limit = 10
) => {
    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
    });

    return apiRequest(`/api/students?${params.toString()}`);
};

export const getStudentById = (studentId: number) => {
    return apiRequest(`/api/students/${studentId}`);
};

export const createStudent = (studentData: any) => {
    return apiRequest("/api/students", {
        method: "POST",
        body: JSON.stringify(studentData),
    });
};
export const updateStudent = (
    studentId: number | string,
    studentData: any
) => {
    return apiRequest(`/api/students/${studentId}`, {
        method: "PUT",
        body: JSON.stringify(studentData),
    });
};
export const deleteStudent = (studentId: any) => {
    return apiRequest(`/api/students/${studentId}`, {
        method: "DELETE"
    });
};
export const searchStudents = (
    searchQuery: string,
    page = 0,
    limit = 10,
    signal?: AbortSignal
) => {
    const params = new URLSearchParams({
        searchQuery,
        page: String(page),
        limit: String(limit),
    });

    return apiRequest(
        `/api/students/search?${params.toString()}`,
        { signal }
    );
};