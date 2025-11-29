import { useEffect, useState } from 'react';

const themes = {
  light: 'Light',
  dark: 'Dark',
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('skillbarter-theme') || 'light'
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('skillbarter-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      <span role="img" aria-label="theme">
        {theme === 'light' ? '☀️' : '🌙'}
      </span>
      <span>{themes[theme]}</span>
    </button>
  );
}

