const colorMap = {
  high: 'bg-rose-100 text-rose-600',
  medium: 'bg-amber-100 text-amber-600',
  low: 'bg-emerald-100 text-emerald-600',
  open: 'bg-indigo-100 text-indigo-600',
  pending: 'bg-amber-100 text-amber-600',
  accepted: 'bg-emerald-100 text-emerald-600',
  rejected: 'bg-rose-100 text-rose-600',
  completed: 'bg-emerald-100 text-emerald-600',
  match: 'bg-emerald-100 text-emerald-600',
  request: 'bg-sky-100 text-sky-600',
  transaction: 'bg-indigo-100 text-indigo-600',
  rating: 'bg-amber-100 text-amber-600',
};

export default function Badge({ tone = 'open', children }) {
  return (
    <span
      className={`badge ${colorMap[tone] ?? 'bg-slate-100 text-slate-600'}`}
    >
      {children}
    </span>
  );
}

