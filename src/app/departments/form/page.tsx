'use client';

import { createDepartment, getDepartmentById, updateDepartment } from '@/src/services/department.service';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DepartmentForm() {

    const searchParams = useSearchParams();
    const router = useRouter();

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

        if (isEdit) {
            try {
                const result = await updateDepartment(id!, formData);
                
                
            } catch (error) {
                console.log('Error updating department:', error);
            }
        } else {
            try {
                const departmentData = await createDepartment(formData);
            } catch (error) {
                console.log('Error creating department:', error);
                
            }
        }

        router.push('/departments');
    };

    return (
        <div>
            <h1>
                {isEdit ? 'Edit Department' : 'Add Department'}
            </h1>

            <form onSubmit={handleSubmit}>
                <input
                    value={formData.department_name}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            department_name: e.target.value
                        })
                    }
                    placeholder="Department Name"
                />

                <input
                    value={formData.hod_name}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            hod_name: e.target.value
                        })
                    }
                    placeholder="HOD Name"
                />

                <button type="submit">
                    {isEdit ? 'Update Department' : 'Create Department'}
                </button>
            </form>
        </div>
    );
}