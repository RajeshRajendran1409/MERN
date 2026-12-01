import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import StudentForm from '../Components/StudentForm';
import {
  createStudent,
  extractErrorMessage,
  getStudentById,
  updateStudent,
} from '../services/student_api';

function AddEditStudent() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!isEditing) return;

    let cancelled = false;
    const loadStudent = async () => {
      try {
        const res = await getStudentById(id);
        if (!cancelled) {
          setInitialData(res?.data || null);
          setLoadError('');
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(extractErrorMessage(err, 'Failed to load student details.'));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadStudent();
    return () => {
      cancelled = true;
    };
  }, [id, isEditing]);

  const handleSubmit = async (formValues) => {
    setSubmitting(true);
    setServerError('');
    try {
      if (isEditing) {
        await updateStudent(id, formValues);
        navigate('/', {
          state: {
            toast: {
              type: 'success',
              message: `${formValues.name} was updated successfully.`,
            },
          },
        });
      } else {
        await createStudent(formValues);
        navigate('/', {
          state: {
            toast: {
              type: 'success',
              message: `${formValues.name} was added successfully.`,
            },
          },
        });
      }
    } catch (err) {
      setServerError(extractErrorMessage(err, 'Unable to save student.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Students</span>
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">
          {isEditing ? 'Edit Student' : 'Add New Student'}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {isEditing
            ? 'Update the student details or replace their profile photo.'
            : 'Fill in the student information below to enroll them in the directory.'}
        </p>

        <div className="mt-6">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
              <span>Loading student data...</span>
            </div>
          ) : loadError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
              <p className="text-sm text-red-700">{loadError}</p>
              <Link
                to="/"
                className="mt-3 inline-block rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700"
              >
                Return to Directory
              </Link>
            </div>
          ) : (
            <StudentForm
              key={initialData?._id || 'new'}
              initialData={initialData}
              onSubmit={handleSubmit}
              onCancel={() => navigate(-1)}
              submitting={submitting}
              serverError={serverError}
              submitLabel={isEditing ? 'Update Student' : 'Create Student'}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default AddEditStudent;
