'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import StudentActions from './studentAction';
import {  StudentType } from '../model';
import { searchStudents } from '@/src/services/student.service';
import { Pagination } from '@/src/model/pagination.model';


interface Props {
    initialStudents: StudentType[];
    initialPagination: Pagination;
}

function calculateAge(dateOfBirth: string): number {
    const [year, month, day] = dateOfBirth.split('-').map(Number);

    const today = new Date();

    let age = today.getFullYear() - year;

    const birthdayNotReached =
        today.getMonth() + 1 < month ||
        (today.getMonth() + 1 === month && today.getDate() < day);

    if (birthdayNotReached) {
        age--;
    }

    return age;
}

export default function StudentTable({
    initialStudents,
    initialPagination
}: Props) {

    const [students, setStudents] = useState<StudentType[]>(initialStudents);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [page, setPage] = useState(0);
    const [pagination, setPagination] = useState(initialPagination);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery.trim());
            setPage(0);
        }, 400);

        return () => clearTimeout(timer);
    }, [searchQuery]);


    useEffect(() => {

        if (!backendUrl) {
            setError('BACKEND_URL is not configured');
            return;
        }

        const controller = new AbortController();

        const fetchStudents = async () => {
            try {
                setLoading(true);
                setError('');

                const params = new URLSearchParams({
                    searchQuery: debouncedSearch,
                    page: String(page),
                    limit: '10'
                });

                const result = await searchStudents(debouncedSearch, page, 10,controller.signal);


                setStudents(result.data);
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

        fetchStudents();

        return () => controller.abort();

    }, [backendUrl, debouncedSearch, page]);
    const handleDeleteStudent = (deletedStudentId: number) => {
        setStudents((prevStudents) =>
            prevStudents.filter((student) => student.stu_id !== deletedStudentId)
        );
    }
    return (
        <div>

            <div className="mb-5">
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
            )}

            <div className="overflow-x-auto">

                <table className="min-w-full border-collapse border border-gray-300">

                    <thead>
                        <tr>
                            <th className="border p-3">Student ID</th>
                            <th className="border p-3">First Name</th>
                            <th className="border p-3">Last Name</th>
                            <th className="border p-3">Email</th>
                            <th className="border p-3">Age</th>
                            <th className="border p-3">Department</th>
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    Loading students...
                                </td>
                            </tr>
                        )}

                        {!loading && students.map((student) => (

                            <tr key={student.stu_id} className="text-center">

                                <td className="border p-3">
                                    {student.stu_id}
                                </td>

                                <td className="border p-3">
                                    {student.first_name}
                                </td>

                                <td className="border p-3">
                                    {student.last_name}
                                </td>

                                <td className="border p-3">
                                    {student.email}
                                </td>

                                <td className="border p-3">
                                    {calculateAge(student.date_of_birth)}
                                </td>
                                <td className="border p-3">
                                    {student.department_name ?? '---'}
                                </td>

                                <td className="border p-3">
                                    <div className="flex items-center justify-center gap-3">

                                        <Link
                                            href={`/students/${student.stu_id}`}
                                            className="text-blue-600 hover:underline"
                                        >
                                            View
                                        </Link>

                                        <Link
                                            href={`/students/${student.stu_id}/edit`}
                                            className="text-green-600 hover:underline"
                                        >
                                            Edit
                                        </Link>

                                        {
                                            student.stu_id != undefined && (
                                                <StudentActions studentId={student.stu_id} onDeleteStudents={handleDeleteStudent}/>
                                            )
                                        }

                                    </div>
                                </td>

                            </tr>
                        ))}

                        {!loading && students.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    No students found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

            <div className="flex items-center justify-between mt-5">

                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total students: {pagination.totalRecords}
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