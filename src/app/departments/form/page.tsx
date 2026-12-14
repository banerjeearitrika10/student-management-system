'use client';

import { createDepartment, getDepartmentById, updateDepartment } from '@/src/services/department.service';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DepartmentForm() {

    const searchParams = useSearchParams();
    const router = useRouter();
    const [error,setError] = useState<string>('');
    const id = searchParams.get('id');
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        department_name: '',
        hod_name: ''
    });

    useEffect(() => {
        if (id) {
            fetchDepartment(id);
        }
    }, [id]);

    const fetchDepartment = async (id: string) => {
        const departmentData = await getDepartmentById(id);

        setFormData({
            department_name: departmentData.data.department_name,
            hod_name: departmentData.data.hod_name
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (isEdit) {
            try {
                const result = await updateDepartment(id!, formData);

                
            } catch (error) {
                setError('Failed to update department');
                console.log('Error updating department:', error);
            }
        } else {
            try {
                const departmentData = await createDepartment(formData);
            } catch (error) {
                setError('Failed to create department');
                console.log('Error creating department:', error);
                
            }
        }

        router.push('/departments');
    };

    return (

           <div className="min-h-screen  p-6">

           <div className="max-w-2xl mx-auto">
   
               <div className="flex items-center justify-between mb-8">
   
                   <h1 className="text-2xl font-bold">
                      {isEdit ? 'Edit Department' : 'Add Department'}
                   </h1>
   
               </div>
   
               <div >
   
                   <form onSubmit={handleSubmit} className="space-y-5">
   
                       <div>
                           <label className="block mb-2 font-medium">
                               Department Name
                           </label>
   
                           <input
                               type="text"
                               value={formData.department_name}
                               onChange={(e) =>
                                   setFormData({
                                       ...formData,
                                       department_name: e.target.value
                                   })
                               }
                               placeholder="Department Name"
                               className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                           />
                       </div>
   
   
                       <div>
                           <label className="block mb-2 font-medium">
                               Hod Name
                           </label>
   
                           <input
                               type="text"
                               value={formData.hod_name}
                               onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        hod_name: e.target.value
                                    })
                                }
                                placeholder="HOD Name"
                               className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                           />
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
                                {isEdit ? 'Update Department' : 'Create Department'}
                           </button>
   
                           <Link
                               href="/departments"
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