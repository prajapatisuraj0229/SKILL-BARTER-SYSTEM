import { useEffect, useMemo, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { matchesApi } from '@/api/api';

export default function Matches() {
  const [status, setStatus] = useState('all');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const { data } = await matchesApi.list({ status });
        setMatches(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load matches');
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [status]);

  const data = useMemo(() => {
    return matches;
  }, [matches]);

  const columns = [
    { accessor: 'id', label: 'Match ID' },
    { accessor: 'requester', label: 'Requester' },
    { accessor: 'offerer', label: 'Offerer' },
    { accessor: 'skill', label: 'Skill' },
    {
      accessor: 'score',
      label: 'Match Score',
      render: (row) => (
        <span className="font-semibold text-brand">{row.score}</span>
      ),
    },
    {
      accessor: 'status',
      label: 'Status',
      render: (row) => <Badge tone={row.status}>{row.status}</Badge>,
    },
    { accessor: 'matchedOn', label: 'Matched On' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Request–Offer Matches"
        subtitle="Live data from the MySQL matches table."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <Card
        title="Matched Pairs"
        subtitle="Data from GET /api/matches"
        actions={
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-sm focus:border-brand focus:outline-none focus:ring-0 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All statuses</option>
            <option value="accepted">Accepted</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
        }
      >
        <Table
          columns={columns}
          data={data}
          loading={loading}
          emptyMessage="No matches for this status."
        />
      </Card>
    </div>
  );
}

