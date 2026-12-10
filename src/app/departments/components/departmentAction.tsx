
'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type Props = {
    departmentId: number;
};

export default function DepartmentActions({ departmentId }: Props) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);


  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this department?'
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

      if (!backendUrl) {
        throw new Error('BACKEND_URL is not configured');
      }

      const response = await fetch(
        `${backendUrl}/api/departments/${departmentId}`,
        { method: 'DELETE' }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete student');
      }

      alert('Department deleted successfully');

      router.refresh();

    } catch (error) {
      console.error('Delete error:', error);

      alert(
        error instanceof Error ? error.message : 'Something went wrong'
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
