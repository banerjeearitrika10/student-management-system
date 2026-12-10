
'use client';

import { deleteStudent } from '@/src/services/student.service';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type Props = {
  studentId: number;
  onDeleteStudents: (id: number) => void;
};

export default function StudentActions({ studentId ,onDeleteStudents}: Props) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);


  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      const result = await deleteStudent(studentId);

      alert('Student deleted successfully');
      onDeleteStudents(studentId);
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
