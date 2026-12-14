'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { searchStudents } from '@/src/services/student.service';
import { DepartmentType } from '../model';
import { Pagination } from '@/src/model/pagination.model';
import { getAllDepartments } from '@/src/services/department.service';
import DepartmentActions from './departmentAction';


interface Props {
    initialDepartments: DepartmentType[];
    initialPagination: Pagination;
}

export default function DepartmentTable({
    initialDepartments,
    initialPagination
}: Props) {

    const [department, setDepartment] = useState<DepartmentType[]>(initialDepartments);
    // const [searchQuery, setSearchQuery] = useState('');
    // const [debouncedSearch, setDebouncedSearch] = useState('');
    const [page, setPage] = useState(0);
    const [pagination, setPagination] = useState(initialPagination);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

    // useEffect(() => {
    //     const timer = setTimeout(() => {
    //         setDebouncedSearch(searchQuery.trim());
    //         setPage(0);
    //     }, 400);

    //     return () => clearTimeout(timer);
    // }, [searchQuery]);


    useEffect(() => {

        const controller = new AbortController();

        const fetchDepartment = async () => {
            try {
                setLoading(true);
                setError('');

                // const params = new URLSearchParams({
                //     searchQuery: debouncedSearch,
                //     page: String(page),
                //     limit: '10'
                // });

                const result = await getAllDepartments(page, 10);


                setDepartment(result.data);
                setPagination(result.pagination);

            } catch (err) {

                if (err instanceof Error && err.name === 'AbortError') {
                    return;
                }

                setError(
                    err instanceof Error
                        ? err.message
                        : 'Something went wrong'
                );

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchDepartment();

        return () => controller.abort();

    }, [ page]);

    const handleDepartmentDelete = (id: number) => {
        setDepartment(prev =>
            prev.filter(department => department.department_id !== id)
        );
    };
    return (
        <div>

            {/* <div className="mb-5">
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name or email..."
                    className="w-full max-w-md border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                />
            </div>

            {error && (
                <p className="text-red-500 mb-4">{error}</p>
            )} */}

            <div className="overflow-x-auto">

                <table className="min-w-full border-collapse border border-gray-300">

                    <thead>
                        <tr>
                            <th className="border p-3">Department ID</th>
                            <th className="border p-3">Department Name</th>
                            <th className="border p-3">HOD Name</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    Loading departments...
                                </td>
                            </tr>
                        )}

                        {!loading && department.map((dept) => (

                            <tr key={dept.department_id} className="text-center">

                                <td className="border p-3">
                                    {dept.department_id}
                                </td>

                                <td className="border p-3">
                                    {dept.department_name}
                                </td>

                                <td className="border p-3">
                                    {dept.hod_name}
                                </td>

                                <td className="border p-3">
                                    <div className="flex items-center justify-center gap-3">

                                        <Link
                                            href={`/departments/${dept.department_id}`}
                                            className="text-blue-600 hover:underline"
                                        >
                                            View
                                        </Link>

                                        <Link
                                           href={`/departments/form?id=${dept.department_id}`}
                                            className="text-green-600 hover:underline"
                                        >
                                            Edit
                                        </Link>

                                        {
                                            dept.department_id != undefined && (
                                                <DepartmentActions departmentId={dept.department_id} onDelete={handleDepartmentDelete}/>
                                            )
                                        }

                                    </div>
                                </td>

                            </tr>
                        ))}

                        {!loading && department.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    No department found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

            <div className="flex items-center justify-between mt-5">

                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total department: {pagination.totalRecords}
                </p>

                <div className="flex items-center gap-3">

                    <button
                        disabled={!pagination.hasPreviousPage || loading}
                        onClick={() => setPage(prev => prev - 1)}
                        className="border px-4 py-2 rounded disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span>
                        Page {pagination.currentPage + 1} of {pagination.totalPages}
                    </span>

                    <button
                        disabled={!pagination.hasNextPage || loading}
                        onClick={() => setPage(prev => prev + 1)}
                        className="border px-4 py-2 rounded disabled:opacity-40"
                    >
                        Next
                    </button>

                </div>

            </div>

        </div>
    );
}