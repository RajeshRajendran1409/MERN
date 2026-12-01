export function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

const YEAR_STYLES = {
  1: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  2: 'bg-sky-50 text-sky-700 ring-sky-200',
  3: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  4: 'bg-amber-50 text-amber-700 ring-amber-200',
  5: 'bg-purple-50 text-purple-700 ring-purple-200',
};

export function getYearBadgeClass(year) {
  return YEAR_STYLES[year] || 'bg-slate-100 text-slate-700 ring-slate-200';
}
