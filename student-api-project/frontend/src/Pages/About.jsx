import { Server, Database, Layout, Cloud } from 'lucide-react';

const STACK = [
  {
    icon: Layout,
    title: 'React 19 + Vite + Tailwind CSS',
    description:
      'Responsive SPA with React Router navigation, form validation, image previews, and Axios API integration.',
  },
  {
    icon: Server,
    title: 'Express 5 REST API',
    description:
      'Full CRUD routes (GET, POST, PUT, PATCH, DELETE) with Helmet security headers, CORS, request logging, and centralized error handling.',
  },
  {
    icon: Database,
    title: 'MongoDB + Mongoose',
    description:
      'Schema-validated student records storing name, course, academic year (1–5), profile image metadata, and timestamps.',
  },
  {
    icon: Cloud,
    title: 'Multer + Cloudinary',
    description:
      'In-memory image upload validation (JPG, PNG, WEBP up to 5MB) with automatic cloud storage and cleanup on update or delete.',
  },
];

const ENDPOINTS = [
  { method: 'GET', path: '/api/students', desc: 'List all students (supports search & year filters)' },
  { method: 'GET', path: '/api/students/:id', desc: 'Fetch a single student by MongoDB ID' },
  { method: 'POST', path: '/api/students', desc: 'Create a student with optional profile_image upload' },
  { method: 'PUT', path: '/api/students/:id', desc: 'Replace student details and optionally update/remove photo' },
  { method: 'PATCH', path: '/api/students/:id', desc: 'Partially update student fields or photo' },
  { method: 'DELETE', path: '/api/students/:id', desc: 'Delete student record and its Cloudinary image' },
];

function About() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          About This Fullstack Project
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          An end-to-end MERN Student Management System connecting a React + Tailwind frontend to a
          Node.js, Express, MongoDB, and Cloudinary backend.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {STACK.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">REST API Endpoints</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {ENDPOINTS.map((ep) => (
            <div
              key={`${ep.method}-${ep.path}`}
              className="flex flex-col gap-2 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex w-16 justify-center rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-800">
                  {ep.method}
                </span>
                <code className="font-mono text-sm text-indigo-700">{ep.path}</code>
              </div>
              <span className="text-sm text-slate-500">{ep.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
