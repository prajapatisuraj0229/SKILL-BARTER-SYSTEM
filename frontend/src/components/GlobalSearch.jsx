import { useState } from 'react';

export default function GlobalSearch({ onSearch }) {
  const [value, setValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(value.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-1 items-center gap-2 rounded-full border border-white/60 bg-white/90 px-4 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-800"
    >
      <span className="text-lg text-slate-400">🔍</span>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search users, skills, requests…"
        className="flex-1 border-none bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:ring-0 dark:text-slate-100"
      />
    </form>
  );
}

