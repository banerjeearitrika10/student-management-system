import { Pagination } from "./pagination.model";

export interface ApiResponse {
    success: boolean;
    message: string;
    data: any;
    pagination: Pagination;
}
