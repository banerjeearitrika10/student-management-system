import { Suspense } from 'react';
import { DepartmentType } from '../model';
import { getDepartmentById } from '@/src/services/department.service';
import Link from 'next/link';

type PageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default function DepartmentDetails({ params }: PageProps) {
    return (
        <Suspense fallback={<div className="p-6">Loading department...</div>}>
            <DepartmentContent params={params} />
        </Suspense>
    );
}

async function DepartmentContent({ params }: PageProps) {
    const { id } = await params;

    const result: {
        success: boolean;
        data: DepartmentType;
    } = await getDepartmentById(id);

    const departmentDetails = result.data;

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-6">
    
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                    Department Details
                </h2>
    
                <Link
                    href={`/departments/form?id=${departmentDetails.department_id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Edit
                </Link>
            </div>
    
            <div className="max-w-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">
    
                <div className="space-y-5">
    
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Department ID
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {departmentDetails.department_id}
                        </p>
                    </div>
    
                    <div className="border-t border-gray-200 dark:border-zinc-700" />
    
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Department Name
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {departmentDetails.department_name}
                        </p>
                    </div>
    
                    <div className="border-t border-gray-200 dark:border-zinc-700" />
    
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Head of Department
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {departmentDetails.hod_name || 'Not assigned'}
                        </p>
                    </div>
    
                </div>
    
                <div className="flex justify-end mt-6 pt-4 border-t border-gray-200 dark:border-zinc-700">
                    <Link
                        href="/departments"
                        className="text-blue-600 hover:underline"
                    >
                        Back to Departments
                    </Link>
                </div>
    
            </div>
        </div>
    );
}