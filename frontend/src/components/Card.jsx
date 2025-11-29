const accentMap = {
  blue: 'from-sky-50 to-white',
  purple: 'from-indigo-50 to-white',
  green: 'from-emerald-50 to-white',
};

export default function Card({
  title,
  subtitle,
  actions,
  children,
  accent = 'blue',
  className = '',
}) {
  return (
    <section
      className={`rounded-2xl bg-gradient-to-br ${accentMap[accent] ?? accentMap.blue} p-6 shadow-glass border border-white/60 dark:bg-slate-800 dark:border-slate-700 ${className}`}
    >
      {(title || actions) && (
        <header className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {title}
            </h3>
            {subtitle && (
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {subtitle}
              </p>
            )}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}
