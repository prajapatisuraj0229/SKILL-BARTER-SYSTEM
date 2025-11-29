export default function StatCard({ label, value, hint, trend }) {
  const trendColor =
    trend && trend.startsWith('+')
      ? 'text-emerald-600'
      : trend && trend.startsWith('-')
      ? 'text-rose-600'
      : 'text-slate-500';

  return (
    <div className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-glass dark:border-slate-700 dark:bg-slate-800/80">
      <p className="text-xs uppercase tracking-widest text-slate-500">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-slate-500 dark:text-slate-300">{hint}</span>
        {trend && <span className={trendColor}>{trend}</span>}
      </div>
    </div>
  );
}

