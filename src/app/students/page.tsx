import Link from 'next/link';
import { Suspense } from 'react';
import StudentTable from './components/studentTable';
import { getAllStudents } from '@/src/services/student.service';

export default function Student() {

    return (
        <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black p-6">

            <div className="flex items-center justify-between w-full mb-6">

                <h1 className="text-2xl font-bold">
                    Student Management
                </h1>

                <Link
                    href="/students/sign-up"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                >
                    + Add Student
                </Link>

            </div>

            <Suspense fallback={<p>Loading students...</p>}>
                <StudentList />
            </Suspense>

        </div>
    );
}

async function StudentList() {

    const result = await getAllStudents(0, 10);

    return (
        <StudentTable
            initialStudents={result.data ?? []}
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