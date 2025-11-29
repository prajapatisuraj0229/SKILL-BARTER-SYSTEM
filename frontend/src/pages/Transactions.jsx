import { useEffect, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { transactionsApi } from '@/api/api';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const { data } = await transactionsApi.list();
        setTransactions(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load transactions');
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);
  const columns = [
    { accessor: 'id', label: 'Txn ID' },
    { accessor: 'parties', label: 'Participants' },
    { accessor: 'detail', label: 'Details' },
    {
      accessor: 'status',
      label: 'Status',
      render: (row) => <Badge tone={row.status === 'completed' ? 'accepted' : 'pending'}>{row.status}</Badge>,
    },
    { accessor: 'credits', label: 'Credits' },
    { accessor: 'date', label: 'Completed At' },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Transactions"
        subtitle="Live data from the MySQL transactions table."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <Card title="Recent Activity" subtitle="Data from GET /api/transactions">
        <Table
          columns={columns}
          data={transactions}
          loading={loading}
          emptyMessage="No transactions to show."
        />
      </Card>
    </div>
  );
}

