import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/Card';
import Table from '@/components/Table';
import PageHeader from '@/components/PageHeader';
import { usersApi } from '@/api/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const { data } = await usersApi.list();
        setUsers(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!query) return users;
    return users.filter((user) => {
      const value = `${user.fullName} ${user.email} ${user.city} ${user.country}`.toLowerCase();
      return value.includes(query.toLowerCase());
    });
  }, [users, query]);


  const columns = [
    { accessor: 'id', label: 'User ID', sortable: true },
    {
      accessor: 'fullName',
      label: 'Name',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">
            {row.fullName}
          </p>
        </div>
      ),
    },
    { accessor: 'email', label: 'Email', sortable: true },
    { accessor: 'city', label: 'City', sortable: true },
    {
      accessor: 'rating',
      label: 'Rating',
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-amber-600 dark:text-amber-400">
          {row.rating?.toFixed(2) || '0.00'}
        </span>
      ),
    },
    {
      accessor: 'createdAt',
      label: 'Joined On',
      sortable: true,
      render: (row) => {
        if (!row.createdAt) return '—';
        const date = new Date(row.createdAt);
        return date.toISOString().split('T')[0];
      },
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Users"
        subtitle="Sample subset of users stored in the users table in MySQL."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <Card
        title="Registered Users (Sample)"
        actions={
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by name, city, or skill"
            className="w-full rounded-full border border-white/60 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-sm focus:border-brand focus:outline-none focus:ring-0 dark:border-slate-700 dark:bg-slate-800 dark:text-white md:w-64"
          />
        }
      >
        <Table
          columns={columns}
          data={filteredUsers}
          loading={loading}
          emptyMessage="No users match your filter."
        />
      </Card>

    </div>
  );
}
