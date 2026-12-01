import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Loader2, Calendar, BookOpen, Hash } from 'lucide-react';
import ConfirmModal from '../Components/ConfirmModal';
import {
  deleteStudent,
  extractErrorMessage,
  getStudentById,
} from '../services/student_api';
import { formatDate, getInitials, getYearBadgeClass } from '../utils/formatters';

function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchStudent = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await getStudentById(id);
        if (!cancelled) {
          setStudent(res?.data || null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(extractErrorMessage(err, 'Unable to load student details.'));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchStudent();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!student) return;
    setDeleting(true);
    try {
      await deleteStudent(student._id);
      navigate('/', {
        state: {
          toast: {
            type: 'success',
            message: `${student.name} was deleted.`,
          },
        },
      });
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to delete student.'));
      setConfirmOpen(false);
      setDeleting(false);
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

      {loading && (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-16 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
          <span>Loading student profile...</span>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm font-medium text-red-700">{error}</p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Back to Directory
          </Link>
        </div>
      )}

      {!loading && !error && student && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <div className="bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-8 sm:px-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              {student.profile_image ? (
                <img
                  src={student.profile_image}
                  alt={student.name}
                  className="h-24 w-24 rounded-2xl border-4 border-white/80 object-cover shadow-md"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white/60 bg-white/15 text-2xl font-bold text-white shadow-md">
                  {getInitials(student.name)}
                </div>
              )}

              <div className="text-white">
                <h1 className="text-2xl font-bold sm:text-3xl">{student.name}</h1>
                <p className="mt-1 text-sm text-indigo-100">{student.course}</p>
                <span
                  className={`mt-3 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getYearBadgeClass(
                    student.year
                  )}`}
                >
                  Year {student.year}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 sm:p-8">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Course</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">{student.course}</dd>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Hash className="h-3.5 w-3.5" />
                  <span>Student ID</span>
                </dt>
                <dd className="mt-1 truncate font-mono text-xs text-slate-700">
                  {student._id}
                </dd>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Enrolled On</span>
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-800">
                  {formatDate(student.createdAt)}
                </dd>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Last Updated</span>
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-800">
                  {formatDate(student.updatedAt)}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-5">
              <Link
                to={`/edit/${student._id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
              >
                <Pencil className="h-4 w-4" />
                <span>Edit Student</span>
              </Link>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete Student</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={confirmOpen}
        title="Delete Student"
        message={
          student
            ? `Are you sure you want to delete "${student.name}"? This action cannot be undone.`
            : ''
        }
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => !deleting && setConfirmOpen(false)}
      />
    </div>
  );
}

export default StudentDetail;
