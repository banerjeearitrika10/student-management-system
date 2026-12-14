import Link from 'next/link';
import { Suspense } from 'react';
import { getAllDepartments } from '@/src/services/department.service';
import { getAllCourses } from '@/src/services/course.service';
import CourseTable from './components/courseTable';

export default function Department() {

    return (
        <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black p-6">

            <div className="flex items-center justify-between w-full mb-6">

                <h1 className="text-2xl font-bold">
                    Courses
                </h1>

                <Link
                    href="/courses/form"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                >
                    + Add Course
                </Link>

            </div>

            <Suspense fallback={<p>Loading courses...</p>}>
                <CourseList />
            </Suspense>

        </div>
    );
}

async function CourseList() {

    const result = await getAllCourses(0, 10);

    return (
        <CourseTable
            initialCourse={result.data ?? []}
            initialPagination={result?.pagination ?? {
                currentPage: 0,
                limit: 10,
                totalRecords: 0,
                totalPages: 0,
                hasNextPage: false,
                hasPreviousPage: false
            }}
        />
    );
}