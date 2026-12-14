import { Suspense } from 'react';
import Link from 'next/link';
import { CourseType } from '../model';
import { getCourseById } from '@/src/services/course.service';

type PageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default function CourseDetails({ params }: PageProps) {
    return (
        <Suspense fallback={<div className="p-6">Loading course...</div>}>
            <CourseContent params={params} />
        </Suspense>
    );
}

async function CourseContent({ params }: PageProps) {
    const { id } = await params;

    const result: {
        success: boolean;
        data: CourseType;
    } = await getCourseById(id);

    const courseDetails = result.data;

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-6">
    
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                    Course Details
                </h2>
    
                <Link
                    href={`/courses/form?id=${courseDetails.course_id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Edit
                </Link>
            </div>
    
            <div className="max-w-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">
    
                <div className="space-y-5">
    
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Course ID
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {courseDetails.course_id}
                        </p>
                    </div>
    
                    <div className="border-t border-gray-200 dark:border-zinc-700" />
    
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Course Name
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {courseDetails.course_name}
                        </p>
                    </div>
    
                    <div className="border-t border-gray-200 dark:border-zinc-700" />
    
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Course fees
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {courseDetails.course_fee || 'Not assigned'}
                        </p>
                    </div>
    
                    <div className="border-t border-gray-200 dark:border-zinc-700" />
        
                        <div>
                            <p className="text-sm text-gray-500 mb-1">
                                Course Duration in Months
                            </p>
                            <p className="font-semibold text-gray-900 dark:text-white">
                                {courseDetails.duration_months || 'Not assigned'}
                            </p>
                        </div>
                    <div className="border-t border-gray-200 dark:border-zinc-700" />
        
                    <div>
                        <p className="text-sm text-gray-500 mb-1">
                            Department
                        </p>
                        <p className="font-semibold text-gray-900 dark:text-white">
                            {courseDetails.department_name || '--'}
                        </p>
                    </div>
                </div>
    
                
    
                <div className="flex justify-end mt-6 pt-4 border-t border-gray-200 dark:border-zinc-700">
                    <Link
                        href="/courses"
                        className="text-blue-600 hover:underline"
                    >
                        Back to Courses
                    </Link>
                </div>
    
            </div>
        </div>
    );
}