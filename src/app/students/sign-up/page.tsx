'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"
import { StudentType } from "../model";
import { getAllDepartments } from "@/src/services/department.service";
import { createStudent } from "@/src/services/student.service";

function Signup() {

  const [formData,setFormData] = useState<StudentType>({
    first_name: '',
    last_name: '',
    email: '',
    date_of_birth: '',
    department_id: ''
  });
  const [error,setError] = useState<string>('');
  const router = useRouter();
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


  const handleSubmit = async(e:any)=>{

    e.preventDefault();

    setError('');

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    

    if (!backendUrl) {
        setError('BACKEND_URL is not configured');
    }
 

    try {

        const studentdata = await createStudent(formData);
        router.push('/students');
    } catch (error) {
      setError('Failed to add student');
    }

    
  }
  const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name , value} =  e.target;
    console.log(name,value);
    
    setFormData((prev)=>(
      {
        ...prev,
        [name]:value
      }
    ))
  }
  return (

    <div className="min-h-screen  p-6">

        <div className="max-w-2xl mx-auto">

            <div className="flex items-center justify-between mb-8">

                <h1 className="text-2xl font-bold">
                    Add Student
                </h1>

            </div>

            <div >

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2 font-medium">
                            First Name
                        </label>

                        <input
                            type="text"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            
                            placeholder="Enter first name"
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        />
                    </div>


                    <div>
                        <label className="block mb-2 font-medium">
                            Last Name
                        </label>

                        <input
                            type="text"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            placeholder="Enter last name"
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            className="w-full border rounded-lg px-4 py-3 outline-none dark:bg-zinc-800"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Date of Birth
                        </label>

                        <input
                            type="date"
                            name="date_of_birth"
                            value={formData.date_of_birth}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 dark:bg-zinc-800"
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
                             Add Student
                        </button>

                        <Link
                            href="/students"
                            className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300"
                        >
                            Cancel
                        </Link>

                    </div>

                </form>

            </div>

        </div>

    </div>
)
}

export default Signup
