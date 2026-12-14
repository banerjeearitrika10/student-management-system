'use client';

import { createCourse, getCourseById, updateCourse } from '@/src/services/course.service';
import { getAllDepartments } from '@/src/services/department.service';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CourseType } from '../model';

export default function CourseForm() {

    const searchParams = useSearchParams();
    const router = useRouter();
    const [error,setError] = useState<string>('');
    const id = searchParams.get('id');
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState<CourseType>({
        course_name: '',
        course_fee: 0,
        duration_months: 0,
        department_id: ''
    });
    const [departments, setDepartments] = useState([]);

    useEffect(()=>{
      async function getDepartment(){
        try{
          const department = await getAllDepartments();
  
          setDepartments(department.data);
        }
        catch(error){
          console.error('Error fetching department:', error);
        }
      }
  
      getDepartment();
    },[]);
    useEffect(() => {
        if (id) {
            fetchCourses(id);
        }
    }, [id]);
    
    const fetchCourses = async (id: string) => {
        const courseData = await getCourseById(id);

        setFormData({
            course_name: courseData.data.course_name,
            course_fee: courseData.data.course_fee,
            duration_months: (courseData.data.duration_months ?? 0),
            department_id: courseData.data.department_id
                ? Number(courseData.data.department_id)
                : ''
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (isEdit) {
            try {
                const result = await updateCourse(id!, formData);

                
            } catch (error) {
                setError('Failed to update course');
                console.log('Error updating course:', error);
            }
        } else {
            try {
                const courseData = await createCourse(formData);
            } catch (error) {
                setError('Failed to create course');
                console.log('Error creating course:', error);
                
            }
        }

        router.push('/courses');
    };

    return (

           <div className="min-h-screen  p-6">

           <div className="max-w-2xl mx-auto">
   
               <div className="flex items-center justify-between mb-8">
   
                   <h1 className="text-2xl font-bold">
                      {isEdit ? 'Edit Course' : 'Add Course'}
                   </h1>
   
               </div>
   
               <div >
   
                   <form onSubmit={handleSubmit} className="space-y-5">
   
                       <div>
                           <label className="block mb-2 font-medium">
                               Course Name
                           </label>
   
                           <input
                               type="text"
                               value={formData.course_name}
                               onChange={(e) =>
                                   setFormData({
                                       ...formData,
                                       course_name: e.target.value
                                   })
                               }
                               placeholder="Course Name"
                               className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                           />
                       </div>
   
   
                       <div>
                           <label className="block mb-2 font-medium">
                               Course Fees
                           </label>
   
                           <input
                               type="text"
                               value={formData.course_fee}
                               onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        course_fee:  Number(e.target.value)
                                    })
                                }
                                placeholder="Course Fees"
                               className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                           />
                       </div>
                       <div>
                           <label className="block mb-2 font-medium">
                           Course Durations
                           </label>
   
                           <input
                               type="text"
                               value={formData.duration_months}
                               onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        duration_months:  Number(e.target.value)
                                    })
                                }
                                placeholder="Course Durations"
                               className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                           />
                       </div>
                       <div>
                        <label className="block mb-2 font-medium">
                            Department
                        </label>

                        <select
                            name="department_id"
                            value={formData.department_id}
                            onChange={(e) => {
                                const departmentId = e.target.value === ''
                                    ? ''
                                    : Number(e.target.value);
                            
                                setFormData(prev => ({
                                    ...prev,
                                    department_id: departmentId
                                }));
                            
                                console.log('Selected department ID:', departmentId);
                            }}
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        >
                            <option value="">Select Department</option>

                            {departments.map((department:any) => (
                                <option
                                    key={department.department_id}
                                    value={department.department_id}
                                >
                                    {department.department_name}
                                </option>
                            ))}
                        </select>
                    </div>
                       {error && (
                           <p className="text-red-500 text-sm">
                               {error}
                           </p>
                       )}
   
                       <div className="flex gap-3 pt-3">
   
                           <button
                               type="submit"
                               className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                           >
                                {isEdit ? 'Update Course' : 'Create Course'}
                           </button>
   
                           <Link
                               href="/courses"
                               className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
                           >
                               Cancel
                           </Link>
   
                       </div>
   
                   </form>
   
               </div>
   
           </div>
   
       </div>
    );
}