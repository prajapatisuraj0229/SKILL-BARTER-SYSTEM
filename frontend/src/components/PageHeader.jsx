export default function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-white/20 bg-white/80 p-6 shadow-glass dark:border-slate-800 dark:bg-slate-900/70">
      <div>
        <p className="text-xs uppercase tracking-widest text-brand">Skill Barter</p>
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

