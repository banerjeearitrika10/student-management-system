import { Suspense } from 'react';
import { StudentType } from '../model';
import Link from 'next/link';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function StudentDetails({ params }: PageProps) {
  return (
    <Suspense fallback={<div>Loading student...</div>}>
      <StudentContent params={params} />
    </Suspense>
  );
}

async function StudentContent({ params }: PageProps) {
  const { id } = await params;
  
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

    if (!backendUrl) {
        throw new Error('BACKEND_URL is not configured');
    }

   const response = await fetch(`${backendUrl}/api/students/${id}`);
   if (!response.ok) {
    throw new Error(
      `Failed to fetch student. Status: ${response.status}`
    );
  }

    const result: {
        success: boolean;
        data: StudentType;
    } = await response.json();

    const studentDetails = result.data;
   console.log("studentDetails", response);
   

  return   ( 
  <div className="min-h-screen bg-zinc-50 dark:bg-black p-6">
    
  <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold">
          Student Details
      </h2>

      <Link
          href={`/students/${studentDetails.stu_id}/edit`}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
          Edit
      </Link>
  </div>

  <div className="max-w-2xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

      <div className="space-y-5">

          <div>
              <p className="text-sm text-gray-500 mb-1">
                  Student ID
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                  {studentDetails.stu_id}
              </p>
          </div>

          <div className="border-t border-gray-200 dark:border-zinc-700" />

          <div>
              <p className="text-sm text-gray-500 mb-1">
              Student Name
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
              {studentDetails.first_name} {studentDetails.last_name}
              </p>
          </div>

          <div className="border-t border-gray-200 dark:border-zinc-700" />

          <div>
              <p className="text-sm text-gray-500 mb-1">
                 Email
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                  {studentDetails.email}
              </p>
          </div>
          <div className="border-t border-gray-200 dark:border-zinc-700" />
          <div>
              <p className="text-sm text-gray-500 mb-1">
              Date of Birth
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                  {studentDetails.date_of_birth}
              </p>
          </div>
      </div>

      <div className="flex justify-end mt-6 pt-4 border-t border-gray-200 dark:border-zinc-700">
          <Link
              href="/students"
              className="text-blue-600 hover:underline"
          >
              Back to Students
          </Link>
      </div>

  </div>
</div>)
}