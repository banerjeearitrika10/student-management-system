import { ApiResponse } from "../model/response.model";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

const getApiUrl = () => {
    if (!API_URL) {
        throw new Error("BACKEND_URL is not configured");
    }

    return API_URL;
};

const apiRequest = async (
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse> => {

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

export const getAllCourses = (
    page?: number,
    limit?: number
) => {
    const params = new URLSearchParams();

    if (page !== undefined && limit !== undefined) {
        params.set("page", String(page));
        params.set("limit", String(limit));
    }

    const queryString = params.toString();

    return apiRequest(
        `/api/courses${queryString ? `?${queryString}` : ""}`
    );
};
export const getCourseById = (courseId: number | string) => {
    return apiRequest(`/api/courses/${courseId}`);
};

export const createCourse = (courseData: any) => {
    return apiRequest("/api/courses", {
        method: "POST",
        body: JSON.stringify(courseData),
    });
};
export const updateCourse = (
    courseId: number | string,
    courseData: any
) => {
    return apiRequest(`/api/courses/${courseId}`, {
        method: "PUT",
        body: JSON.stringify(courseData),
    });
};
export const deleteCourse = (courseId: any) => {
    return apiRequest(`/api/courses/${courseId}`, {
        method: "DELETE"
    });
};

