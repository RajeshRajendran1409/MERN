import { useEffect, useState } from 'react';
import { Upload, Trash2, Loader2, User } from 'lucide-react';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const SUGGESTED_COURSES = [
  'Computer Science',
  'Data Science',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Business Administration',
];

function StudentForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitting = false,
  serverError = '',
  submitLabel = 'Save Student',
}) {
  const [name, setName] = useState(initialData?.name || '');
  const [course, setCourse] = useState(initialData?.course || '');
  const [year, setYear] = useState(initialData?.year ? String(initialData.year) : '1');
  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(initialData?.profile_image || '');
  const [removeImage, setRemoveImage] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        profileImage: 'Only JPG, JPEG, PNG, and WEBP images are allowed.',
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({
        ...prev,
        profileImage: 'Image size must be 5MB or smaller.',
      }));
      return;
    }

    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }

    setErrors((prev) => ({ ...prev, profileImage: '' }));
    setProfileImage(file);
    setRemoveImage(false);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleClearImage = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setProfileImage(null);
    setPreviewUrl('');
    setRemoveImage(Boolean(initialData?.profile_image));
    setErrors((prev) => ({ ...prev, profileImage: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!course.trim()) {
      nextErrors.course = 'Course is required.';
    }
    const parsedYear = Number(year);
    if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > 5) {
      nextErrors.year = 'Year must be a whole number between 1 and 5.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      course: course.trim(),
      year: Number(year),
      profileImage,
      removeImage,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Student preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <User className="h-9 w-9 text-slate-300" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <p className="text-sm font-medium text-slate-800">Profile Photo (optional)</p>
          <p className="text-xs text-slate-500">JPG, JPEG, PNG or WEBP up to 5MB.</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5" />
              <span>{previewUrl ? 'Change Photo' : 'Upload Photo'}</span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                disabled={submitting}
              />
            </label>

            {previewUrl && (
              <button
                type="button"
                onClick={handleClearImage}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
          {errors.profileImage && (
            <p className="text-xs text-red-600">{errors.profileImage}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="student-name" className="block text-sm font-medium text-slate-700">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="student-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
          }}
          placeholder="e.g. Ananya Sharma"
          disabled={submitting}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:bg-slate-100"
        />
        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="student-course" className="block text-sm font-medium text-slate-700">
            Course / Department <span className="text-red-500">*</span>
          </label>
          <input
            id="student-course"
            type="text"
            list="course-suggestions"
            value={course}
            onChange={(e) => {
              setCourse(e.target.value);
              if (errors.course) setErrors((prev) => ({ ...prev, course: '' }));
            }}
            placeholder="e.g. Computer Science"
            disabled={submitting}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:bg-slate-100"
          />
          <datalist id="course-suggestions">
            {SUGGESTED_COURSES.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
          {errors.course && <p className="mt-1 text-xs text-red-600">{errors.course}</p>}
        </div>

        <div>
          <label htmlFor="student-year" className="block text-sm font-medium text-slate-700">
            Academic Year <span className="text-red-500">*</span>
          </label>
          <select
            id="student-year"
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              if (errors.year) setErrors((prev) => ({ ...prev, year: '' }));
            }}
            disabled={submitting}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:bg-slate-100"
          >
            {[1, 2, 3, 4, 5].map((y) => (
              <option key={y} value={String(y)}>
                Year {y}
              </option>
            ))}
          </select>
          {errors.year && <p className="mt-1 text-xs text-red-600">{errors.year}</p>}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{submitting ? 'Saving...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
