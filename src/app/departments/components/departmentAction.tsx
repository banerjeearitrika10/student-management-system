'use client';

import { deleteDepartment } from '@/src/services/department.service';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type Props = {
    departmentId: number;
    onDelete: (id: number) => void;
};

export default function DepartmentActions({ departmentId,onDelete }: Props) {
    const router = useRouter();
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this department?'
        );

        if (!confirmed) return;

        try {
            setDeleting(true);

            await deleteDepartment(departmentId);

            alert('Department deleted successfully');

            onDelete(departmentId);

        } catch (error) {
            console.error('Delete error:', error);

            alert(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong'
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="text-red-600 hover:underline disabled:opacity-50"
        >
            {deleting ? 'Deleting...' : 'Delete'}
        </button>
    );
}