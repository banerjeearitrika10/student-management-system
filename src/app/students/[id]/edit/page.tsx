'use client'
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { StudentType } from '../../model';
import { getAllDepartments } from '@/src/services/department.service';
import { getStudentById, updateStudent } from '@/src/services/student.service';

const EditStudent = () => {
    const {id} = useParams();
    const router = useRouter();

    const [studentData, setStudentData] = useState<StudentType>({
        first_name: '',
        last_name: '',
        email: '',
        date_of_birth: '',
        department_id: ''
      });;
    const [loading,setLoading] = useState<boolean>(true);
    const [saving,setSaving] = useState<boolean>(false);
    const [error,setError] = useState<string>('');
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

    useEffect(()=>{
        const fetchStudentData = async ()=>{
            try {
                setLoading(true);
                    const response = await getStudentById(Number(id));
                    setStudentData(response.data);
                
            } catch (error:any) {
                setError(error);
            }
            finally{
                setLoading(false);
            }
        }
        fetchStudentData()
    },[id]);

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name , value} =  e.target;
        console.log(name,value);
        
        setStudentData(prev =>
            prev ? { ...prev, [name]: value } : prev
          );
      }
      const handleSubmit = async (e:any)=>{
        e.preventDefault();
        if(!studentData){
            return;
        }

        try {
            setSaving(true);

            const updatedStudentData= await updateStudent(Number(id), studentData);
            console.log("response", updatedStudentData);
            
            router.push('/students');

        } catch (error) {
            setError('Failed to update student');
        }
        finally{
            setSaving(false);
        }
      }

      if (loading) return <p className="p-6">Loading student...</p>;

      if (!studentData) return <p className="p-6">Student not found.</p>;

  return (
    <div className="min-h-screen  p-6">

    <div className="max-w-2xl mx-auto">

        <div className="flex items-center justify-between mb-8">

            <h1 className="text-2xl font-bold">
                Update Student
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
                        value={studentData.first_name}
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
                        value={studentData.last_name}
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
                        value={studentData.email}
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
                        value={studentData.date_of_birth}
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
                            value={studentData.department_id}
                            onChange={(e) => {
                                const departmentId = e.target.value === ''
                                    ? ''
                                    : Number(e.target.value);
                            
                                setStudentData(prev => ({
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
                    {saving ? 'Updating...' : 'Update Student'}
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

export default EditStudent;