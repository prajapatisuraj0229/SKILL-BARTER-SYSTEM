export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/20 bg-white/70 py-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <p>
          Skill Barter · Built with React, Vite, TailwindCSS, Express &amp; MySQL.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs uppercase tracking-wide">
          <span>API: http://localhost:4000/api</span>
          <span>Frontend: http://localhost:3000</span>
          <span>Database: skill_barter</span>
        </div>
      </div>
    </footer>
  );
}

