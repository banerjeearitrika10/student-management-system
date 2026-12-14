'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Pagination } from '@/src/model/pagination.model';
import { CourseType } from '../model';
import { getAllCourses } from '@/src/services/course.service';


interface Props {
    initialCourse: CourseType[];
    initialPagination: Pagination;
}

export default function CourseTable({
    initialCourse,
    initialPagination
}: Props) {

    const [courses, setCourses] = useState<CourseType[]>(initialCourse);
    // const [searchQuery, setSearchQuery] = useState('');
    // const [debouncedSearch, setDebouncedSearch] = useState('');
    const [page, setPage] = useState(0);
    const [pagination, setPagination] = useState(initialPagination);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');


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

                const result = await getAllCourses(page, 10);


                setCourses(result.data);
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
        setCourses(prev =>
            prev.filter(course => course.course_id !== id)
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
                            <th className="border p-3">Course ID</th>
                            <th className="border p-3">Course Name</th>
                            <th className="border p-3">Course Fee</th>
                            <th className="border p-3">Course Duration</th>
                            <th className="border p-3">Department Name</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    Loading courses...
                                </td>
                            </tr>
                        )}

                        {!loading && courses.map((course) => (

                            <tr key={course.course_id} className="text-center">

                                <td className="border p-3">
                                    {course.course_id}
                                </td>

                                <td className="border p-3">
                                    {course.course_name}
                                </td>
                                <td className="border p-3">
                                    {course.course_fee}
                                </td>
                                <td className="border p-3">
                                    {course.duration_months} months
                                </td>
                                <td className="border p-3">
                                    {course.department_name}
                                </td>

                                <td className="border p-3">
                                    <div className="flex items-center justify-center gap-3">

                                        <Link
                                            href={`/courses/${course.course_id}`}
                                            className="text-blue-600 hover:underline"
                                        >
                                            View
                                        </Link>

                                        <Link
                                           href={`/courses/form?id=${course.course_id}`}
                                            className="text-green-600 hover:underline"
                                        >
                                            Edit
                                        </Link>

                                        {/* {
                                            dept.department_id != undefined && (
                                                <DepartmentActions departmentId={dept.department_id} onDelete={handleDepartmentDelete}/>
                                            )
                                        } */}

                                    </div>
                                </td>

                            </tr>
                        ))}

                        {!loading && courses.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    No course found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

            <div className="flex items-center justify-between mt-5">

                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total course: {pagination.totalRecords}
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