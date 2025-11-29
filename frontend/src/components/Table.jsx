export default function Table({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No data available',
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <span className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-brand"></span>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="py-12 text-center text-slate-500">{emptyMessage}</div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/70 bg-white/70 shadow-glass dark:border-slate-700 dark:bg-slate-800">
      <table className="min-w-full divide-y divide-slate-100 text-sm dark:divide-slate-700">
        <thead className="bg-slate-50/80 text-left uppercase tracking-wide text-xs font-semibold text-slate-500 dark:bg-slate-900/50 dark:text-slate-300">
          <tr>
            {columns.map((column) => (
              <th key={column.accessor} className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <span>{column.label}</span>
                  {column.sortable && (
                    <span className="inline-flex flex-col text-[10px] leading-none">
                      <span className="text-slate-400">▲</span>
                      <span className="text-slate-400">▼</span>
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white/70 dark:divide-slate-700 dark:bg-slate-800">
          {data.map((row, rowIndex) => (
            <tr
              key={row.id ?? rowIndex}
              className="transition-colors hover:bg-purple-900/20 dark:hover:bg-purple-900/30"
            >
              {columns.map((column) => (
                <td key={column.accessor} className="px-4 py-3 text-slate-700 dark:text-slate-100">
                  {column.render
                    ? column.render(row)
                    : row[column.accessor] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
