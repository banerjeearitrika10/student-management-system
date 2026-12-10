import { Suspense } from 'react';
import { StudentType } from '../model';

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
   

  return   <div className='flex flex-col flex-1   bg-zinc-50 dark:bg-black p-6'>
   <div className='flex items-center justify-between w-full mb-6'>
        <h2 className="text-2xl font-bold">Student Details</h2>
        </div>
        <p>ID: {studentDetails.stu_id}</p>
        <p>Name: {studentDetails.first_name} {studentDetails.last_name}</p>
        <p>Email: {studentDetails.email}</p>
        <p>Date of Birth: {studentDetails.date_of_birth}</p>
   
</div>;
}