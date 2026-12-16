
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';


import {
    StudentCourseFormData,
    StudentOption,
    CourseOption
} from '../model';
import { getStudentsForEnrollment, getCoursesForEnrollment, getStudentCourseById, updateStudentCourse, createStudentCourse } from '@/src/services/studentCourse.service';

const initialForm: StudentCourseFormData = {
    stu_id: '',
    course_id: '',
    enrollment_date: new Date().toISOString().substring(0, 10)
};

export default function EnrollmentForm() {

    const router = useRouter();
    const searchParams = useSearchParams();

    const id = searchParams.get('id');
    const isEdit = Boolean(id);

    const [formData, setFormData] =
        useState<StudentCourseFormData>(initialForm);

    const [students, setStudents] = useState<StudentOption[]>([]);
    const [courses, setCourses] = useState<CourseOption[]>([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Load dropdown data
    useEffect(() => {

        async function loadDropdowns() {
            try {

                const [studentData, courseData] = await Promise.all([
                    getStudentsForEnrollment(),
                    getCoursesForEnrollment()
                ]);

                setStudents(studentData ?? []);
                setCourses(courseData ?? []);

            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load students and courses'
                );
            }
        }

        loadDropdowns();

    }, []);

    // Load existing enrollment when editing
    useEffect(() => {

        if (!id) return;

        async function fetchEnrollment() {

            try {
                setLoading(true);

                const result = await getStudentCourseById(Number(id));

                setFormData({
                    stu_id: Number(result.stu_id),
                    course_id: Number(result.course_id),
                    enrollment_date: result.enrollment_date
                        ? result.enrollment_date.substring(0, 10)
                        : ''
                });

            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : 'Failed to fetch enrollment'
                );
            } finally {
                setLoading(false);
            }
        }

        fetchEnrollment();

    }, [id]);

    // Handle input changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]:
                name === 'stu_id' || name === 'course_id'
                    ? value === '' ? '' : Number(value)
                    : value
        }));
    };

    // Create or update
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();

        setError('');

        if (!formData.stu_id || !formData.course_id) {
            setError('Please select a student and course');
            return;
        }

        try {

            setLoading(true);

            if (isEdit) {

                await updateStudentCourse(Number(id), formData);

            } else {

                await createStudentCourse(formData);

            }

            router.push('/enrollments');
            router.refresh();

        } catch (error) {

            setError(
                error instanceof Error
                    ? error.message
                    : isEdit
                        ? 'Failed to update enrollment'
                        : 'Failed to create enrollment'
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen p-6">

            <div className="max-w-2xl mx-auto">

                <div className="flex items-center justify-between mb-8">

                    <h1 className="text-2xl font-bold">
                        {isEdit ? 'Edit Enrollment' : 'Add Enrollment'}
                    </h1>

                </div>

                {error && (
                    <p className="text-red-500 text-sm mb-4">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Student dropdown */}

                    <div>

                        <label className="block mb-2 font-medium">
                            Student
                        </label>

                        <select
                            name="stu_id"
                            value={formData.stu_id}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        >

                            <option value="">
                                Select Student
                            </option>

                            {students.map(student => (
                                <option
                                    key={student.stu_id}
                                    value={student.stu_id}
                                >
                                    {student.first_name} {student.last_name}
                                </option>
                            ))}

                        </select>

                    </div>

                    {/* Course dropdown */}

                    <div>

                        <label className="block mb-2 font-medium">
                            Course
                        </label>

                        <select
                            name="course_id"
                            value={formData.course_id}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        >

                            <option value="">
                                Select Course
                            </option>

                            {courses.map(course => (
                                <option
                                    key={course.course_id}
                                    value={course.course_id}
                                >
                                    {course.course_name}
                                </option>
                            ))}

                        </select>

                    </div>

                    {/* Enrollment Date */}

                    <div>

                        <label className="block mb-2 font-medium">
                            Enrollment Date
                        </label>

                        <input
                            type="date"
                            name="enrollment_date"
                            value={formData.enrollment_date}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        />

                    </div>

                    <div className="flex gap-3 pt-3">

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading
                                ? 'Please wait...'
                                : isEdit
                                    ? 'Update Enrollment'
                                    : 'Create Enrollment'}
                        </button>

                        <Link
                            href="/enrollments"
                            className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
                        >
                            Cancel
                        </Link>

                    </div>

                </form>

            </div>

        </div>
    );
}
