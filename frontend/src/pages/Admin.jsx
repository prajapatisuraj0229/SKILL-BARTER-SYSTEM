import { useEffect, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import StatCard from '@/components/StatCard';
import { adminApi } from '@/api/api';

export default function Admin() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSkills: 0,
    totalRequests: 0,
    completedTransactions: 0,
  });
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const { data } = await adminApi.stats();
        setStats(data.stats);
        setActivity(data.activity);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load admin stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const metrics = [
    { label: 'Total Users', value: stats.totalUsers.toLocaleString(), hint: 'Rows in users table' },
    { label: 'Total Skills', value: stats.totalSkills.toLocaleString(), hint: 'Rows in skills table' },
    { label: 'Skill Requests', value: stats.totalRequests.toLocaleString(), hint: 'Rows in requests table' },
    { label: 'Completed Transactions', value: stats.completedTransactions.toLocaleString(), hint: 'Rows in transactions table' },
  ];
  const columns = [
    {
      accessor: 'type',
      label: 'Type',
      render: (row) => <Badge tone={row.type.toLowerCase()}>{row.type}</Badge>,
    },
    { accessor: 'ref', label: 'Reference' },
    { accessor: 'user', label: 'User' },
    { accessor: 'detail', label: 'Details' },
    { accessor: 'date', label: 'Date' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Dashboard"
        subtitle="Live database statistics and recent activity."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            hint={metric.hint}
          />
        ))}
      </section>

      <Card title="Recent Activity" subtitle="Data from GET /api/admin/stats">
        <Table
          columns={columns}
          data={activity}
          loading={loading}
          emptyMessage="No admin activity recorded."
        />
      </Card>
    </div>
  );
}

