import Card from '@/components/Card';
import StatCard from '@/components/StatCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const overviewCards = [
    {
      number: '7',
      title: 'Core Tables',
      description: 'Users, Skills, Requests, Offers, Matches, Transactions, Ratings.',
    },
    {
      number: '350+',
      title: 'Sample Records',
      description: 'Static dummy data representing a realistic barter marketplace.',
    },
    {
      number: '3',
      title: 'Triggers & Procedures',
      description: 'Auto rating updates, request closing, profile views and more.',
    },
    {
      number: '4',
      title: 'Database Views',
      description: 'User skills, request–offer matches, transaction history, rating summary.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section with Purple Background */}
      <section className="rounded-3xl bg-gradient-to-br from-purple-600 to-purple-800 px-8 py-16 text-center shadow-2xl dark:from-purple-700 dark:to-purple-900">
        <h1 className="mb-4 text-5xl font-bold text-white md:text-6xl">
          Skill Barter Platform
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-purple-100 md:text-xl">
          A community-driven platform where users exchange skills like design, coding, content writing and more—without using money.
        </p>
        <Link
          to="/users"
          className="inline-flex items-center rounded-xl bg-purple-900 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-purple-950 hover:-translate-y-0.5 dark:bg-purple-950 dark:hover:bg-purple-900"
        >
          View Sample Database
        </Link>
      </section>

      {/* Project Overview Section */}
      <section className="space-y-6">
        <div>
          <h2 className="mb-3 text-3xl font-bold text-slate-900 dark:text-white">
            Project Overview
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            This UI visually represents a database-driven Skill Barter System built using MySQL. 
            All data shown in the tables is hardcoded and mirrors sample entries from the underlying database.
          </p>
        </div>

        {/* Four Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {overviewCards.map((card, index) => (
            <Card
              key={index}
              className="rounded-2xl border border-white/70 bg-white/80 p-6 shadow-glass dark:border-slate-700 dark:bg-slate-800/80"
            >
              <p className="mb-2 text-4xl font-bold text-purple-600 dark:text-purple-400">
                {card.number}
              </p>
              <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
                {card.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {card.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

