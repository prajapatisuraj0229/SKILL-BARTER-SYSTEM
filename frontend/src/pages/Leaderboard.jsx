import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/Card';
import Table from '@/components/Table';
import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import { leaderboardApi } from '@/api/api';

export default function Leaderboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await leaderboardApi.list();
        setRows(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Unable to load leaderboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const topThree = rows.slice(0, 3);
  const averages = useMemo(() => {
    if (!rows.length) {
      return { score: 0, rating: '0.0', trades: 0 };
    }
    const score = Math.round(
      rows.reduce((acc, item) => acc + (item.score || 0), 0) / rows.length
    );
    const rating = (
      rows.reduce((acc, item) => acc + (item.rating || 0), 0) / rows.length
    ).toFixed(2);
    const trades = rows.reduce(
      (acc, item) => acc + (item.completedTrades || 0),
      0
    );
    return { score, rating, trades };
  }, [rows]);

  const columns = [
    { accessor: 'rank', label: 'Rank' },
    {
      accessor: 'fullName',
      label: 'Member',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">
            {row.fullName}
          </p>
          <p className="text-xs text-slate-500">
            {row.city}, {row.country}
          </p>
        </div>
      ),
    },
    {
      accessor: 'score',
      label: 'Score',
      render: (row) => (
        <span className="font-semibold text-brand">{row.score}</span>
      ),
    },
    {
      accessor: 'rating',
      label: 'Rating',
      render: (row) => (
        <span className="font-semibold text-amber-600 dark:text-amber-400">
          {row.rating?.toFixed(2)}
        </span>
      ),
    },
    { accessor: 'completedTrades', label: 'Completed Trades' },
    { accessor: 'totalCredits', label: 'Credits Earned' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Leaderboard"
        subtitle="Aggregated from the leaderboard table; sorted by score derived from trades + ratings."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Average Score" value={averages.score} hint="Across current results" />
        <StatCard label="Average Rating" value={averages.rating} hint="Leaderboard participants" />
        <StatCard label="Trades Logged" value={averages.trades} hint="Sum of completed trades" />
      </section>

      <Card title="Top Performers" subtitle="Celebrating barter champions" accent="purple">
        <div className="grid gap-4 md:grid-cols-3">
          {topThree.map((member) => (
            <div
              key={member.rank}
              className="rounded-2xl border border-white/60 bg-white/80 p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-800"
            >
              <p className="text-xs uppercase tracking-widest text-slate-500">
                #{member.rank}
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                {member.fullName}
              </p>
              <p className="text-xs text-slate-500">
                {member.city}, {member.country}
              </p>
              <p className="mt-3 text-sm">
                Score{' '}
                <span className="font-semibold text-brand">{member.score}</span>
              </p>
            </div>
          ))}
          {!topThree.length && (
            <p className="text-sm text-slate-500">
              No leaderboard entries yet. Seed the database to get started.
            </p>
          )}
        </div>
      </Card>

      <Card title="Full Leaderboard" subtitle="Data from GET /api/leaderboard">
        <Table
          columns={columns}
          data={rows}
          loading={loading}
          emptyMessage="No leaderboard rows available."
        />
      </Card>
    </div>
  );
}
