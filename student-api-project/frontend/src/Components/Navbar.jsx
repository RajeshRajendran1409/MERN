import { NavLink, Link } from 'react-router-dom';
import { GraduationCap, Users, UserPlus, Info } from 'lucide-react';

function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <span className="block text-base font-bold leading-tight">Student Portal</span>
            <span className="block text-xs text-slate-500">Fullstack CRUD</span>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Primary navigation">
          <NavLink to="/" end className={linkClass}>
            <Users className="h-4 w-4" />
            <span>Students</span>
          </NavLink>
          <NavLink to="/add" className={linkClass}>
            <UserPlus className="h-4 w-4" />
            <span>Add Student</span>
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            <Info className="h-4 w-4" />
            <span className="hidden sm:inline">About</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
