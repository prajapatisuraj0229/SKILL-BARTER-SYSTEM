import { useEffect, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { ratingsApi } from '@/api/api';

export default function Ratings() {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        setLoading(true);
        const { data } = await ratingsApi.list();
        setRatings(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load ratings');
        setRatings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRatings();
  }, []);
  const columns = [
    { accessor: 'id', label: 'Rating ID' },
    { accessor: 'user', label: 'Submitted By' },
    { accessor: 'feedback', label: 'Feedback' },
    {
      accessor: 'score',
      label: 'Score',
      render: (row) => (
        <span className="font-semibold text-amber-500">{row.score} ★</span>
      ),
    },
    { accessor: 'date', label: 'Recorded At' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Ratings"
        subtitle="Live data from the MySQL ratings table."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <Card title="Recent Ratings" subtitle="Data from GET /api/ratings">
        <Table
          columns={columns}
          data={ratings}
          loading={loading}
          emptyMessage="No ratings recorded."
        />
      </Card>
    </div>
  );
}

