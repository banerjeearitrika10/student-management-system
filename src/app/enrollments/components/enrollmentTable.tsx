
'use client';

import { useState } from 'react';
import Link from 'next/link';

import { StudentCourse } from '../model';
import { getStudentCourses, deleteStudentCourse } from '@/src/services/studentCourse.service';

interface Props {
    initialEnrollments: StudentCourse[];
}

export default function EnrollmentTable({
    initialEnrollments
}: Props) {

    const [enrollments, setEnrollments] =
        useState<StudentCourse[]>(initialEnrollments);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const refreshEnrollments = async () => {
        const result = await getStudentCourses();
        setEnrollments(result ?? []);
    };

    const handleDelete = async (id: number) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this enrollment?'
        );

        if (!confirmed) return;

        try {
            setLoading(true);
            setError('');

            await deleteStudentCourse(id);

            await refreshEnrollments();

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Failed to delete enrollment'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            {error && (
                <p className="text-red-500 mb-4">{error}</p>
            )}

            <div className="overflow-x-auto">

                <table className="min-w-full border-collapse border border-gray-300">

                    <thead>
                        <tr>
                            <th className="border p-3">Student Name</th>
                            <th className="border p-3">Course Name</th>
                            <th className="border p-3">Enrollment Date</th>
                            {/* <th className="border p-3">Created At</th> */}
                            <th className="border p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    Processing...
                                </td>
                            </tr>
                        )}

                        {!loading && enrollments.map(item => (

                            <tr
                                key={item.student_course_id}
                                className="text-center"
                            >

                                <td className="border p-3">
                                    {item.first_name} {item.last_name}
                                </td>

                                <td className="border p-3">
                                    {item.course_name}
                                </td>

                                <td className="border p-3">
                                    {item.enrollment_date?.substring(0, 10)}
                                </td>

                              {/* <td className="border p-3">
                                    {item.created_at
                                        ? new Date(item.created_at).toISOString().substring(0, 10)
                                        : '-'}
                                </td> */}

                                <td className="border p-3">

                                    <div className="flex items-center justify-center gap-3">

                                        <Link
                                            href={`/enrollments/form?id=${item.student_course_id}`}
                                            className="text-green-600 hover:underline"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            type="button"
                                            disabled={loading}
                                            onClick={() => handleDelete(item.student_course_id)}
                                            className="text-red-600 hover:underline disabled:opacity-50"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                        {!loading && enrollments.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center p-4">
                                    No enrollments found
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}
