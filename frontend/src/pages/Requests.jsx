import { useEffect, useMemo, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { requestsApi } from '@/api/api';

export default function Requests() {
  const [urgency, setUrgency] = useState('all');
  const [status, setStatus] = useState('all');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const { data } = await requestsApi.list({ urgency, status });
        setRequests(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load requests');
        setRequests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [urgency, status]);

  const data = useMemo(() => {
    return requests;
  }, [requests]);


  const columns = [
    { accessor: 'id', label: 'Request ID' },
    {
      accessor: 'user',
      label: 'Requested By',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">
            {row.user || row.fullName || '—'}
          </p>
          <p className="text-xs text-slate-500">{row.userId || row.id}</p>
        </div>
      ),
    },
    { accessor: 'skill', label: 'Skill Needed' },
    {
      accessor: 'urgency',
      label: 'Urgency',
      render: (row) => <Badge tone={row.urgency}>{row.urgency}</Badge>,
    },
    {
      accessor: 'status',
      label: 'Status',
      render: (row) => <Badge tone="open">{row.status}</Badge>,
    },
    { accessor: 'postedOn', label: 'Posted On' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Skill Requests"
        subtitle="Live data from the MySQL requests table."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <Card
        title="Active Requests"
        subtitle="Data from GET /api/requests"
        actions={
          <div className="flex flex-wrap gap-3">
            <select
              value={urgency}
              onChange={(event) => setUrgency(event.target.value)}
              className="rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-sm focus:border-brand focus:outline-none focus:ring-0 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All urgencies</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-sm focus:border-brand focus:outline-none focus:ring-0 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All statuses</option>
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        }
      >
        <Table
          columns={columns}
          data={data}
          loading={loading}
          emptyMessage="No requests match the selected filters."
        />
      </Card>
    </div>
  );
}

