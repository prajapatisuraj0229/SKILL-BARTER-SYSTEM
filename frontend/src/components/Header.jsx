import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import GlobalSearch from './GlobalSearch';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Users', to: '/users' },
  { label: 'Skills', to: '/skills' },
  { label: 'Requests', to: '/requests' },
  { label: 'Matches', to: '/matches' },
  { label: 'Transactions', to: '/transactions' },
  { label: 'Ratings', to: '/ratings' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Admin', to: '/admin' },
];

const linkClasses = ({ isActive }) =>
  `text-sm font-medium transition hover:text-brand ${
    isActive ? 'text-brand' : 'text-slate-500 dark:text-slate-300'
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden"
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="text-2xl text-slate-700 dark:text-white">☰</span>
          </button>
          <NavLink
            to="/"
            className="text-2xl font-semibold text-slate-900 dark:text-white"
          >
            Skill<span className="text-brand">Barter</span>
          </NavLink>
        </div>

        <div className="hidden flex-1 items-center gap-4 md:flex">
          <GlobalSearch />
          <ThemeToggle />
        </div>
      </div>

      <nav
        className={`border-t border-white/30 px-4 pb-4 md:border-none md:p-0 ${
          open ? 'block' : 'hidden md:block'
        }`}
      >
        <ul className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <li className="md:hidden">
            <GlobalSearch />
          </li>
          <li className="md:hidden">
            <ThemeToggle />
          </li>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={linkClasses} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

