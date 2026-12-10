const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

interface Pagination {
    currentPage: number;
    limit: number;
    totalRecords: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}

interface DepartmentApiResponse {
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
): Promise<DepartmentApiResponse> => {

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

export const getAllDepartments = (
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
        `/api/departments${queryString ? `?${queryString}` : ""}`
    );
};
export const getDepartmentById = (departmentId: number | string) => {
    return apiRequest(`/api/departments/${departmentId}`);
};

export const createDepartment = (departmentData: any) => {
    return apiRequest("/api/departments", {
        method: "POST",
        body: JSON.stringify(departmentData),
    });
};
export const updateDepartment = (
    departmentId: number | string,
    departmentData: any
) => {
    return apiRequest(`/api/departments/${departmentId}`, {
        method: "PUT",
        body: JSON.stringify(departmentData),
    });
};
export const deleteDepartment = (departmentId: any) => {
    return apiRequest(`/api/departments/${departmentId}`, {
        method: "DELETE"
    });
};

