import Link from 'next/link';
import { Suspense } from 'react';
import { getAllDepartments } from '@/src/services/department.service';
import DepartmentTable from './components/departmentTable';

export default function Department() {

    return (
        <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black p-6">

            <div className="flex items-center justify-between w-full mb-6">

                <h1 className="text-2xl font-bold">
                    Departments
                </h1>

                <Link
                    href="/departments/form"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition"
                >
                    + Add Department
                </Link>

            </div>

            <Suspense fallback={<p>Loading departments...</p>}>
                <DepartmentList />
            </Suspense>

        </div>
    );
}

async function DepartmentList() {

    const result = await getAllDepartments(0, 10);

    return (
        <DepartmentTable
            initialDepartments={result.data ?? []}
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