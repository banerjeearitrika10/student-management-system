
import Link from 'next/link';
import { Suspense } from 'react';
import { getStudentCourses } from '@/src/services/studentCourse.service';
import EnrollmentTable from './components/enrollmentTable';

export default function Enrollments() {
    return (
        <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black p-6">

            <div className="flex items-center justify-between w-full mb-6">

                <h1 className="text-2xl font-bold">
                    Student Enrollments
                </h1>

                <Link
                    href="/enrollments/form"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                >
                    + Add Enrollment
                </Link>

            </div>

            <Suspense fallback={<p>Loading enrollments...</p>}>
                <EnrollmentList />
            </Suspense>

        </div>
    );
}

async function EnrollmentList() {

    const result = await getStudentCourses();

    return (
        <EnrollmentTable
            initialEnrollments={result ?? []}
        />
    );
}
