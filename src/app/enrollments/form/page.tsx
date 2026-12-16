import { Suspense } from 'react';
import EnrollmentForm from '../components/enrollmentForm';


export default function EnrollmentFormPage() {
    return (
        <Suspense fallback={<p className="p-6">Loading form...</p>}>
            <EnrollmentForm />
        </Suspense>
    );
}