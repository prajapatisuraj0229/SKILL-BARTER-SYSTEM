import { useEffect, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Card from '@/components/Card';
import Table from '@/components/Table';
import Badge from '@/components/Badge';
import { skillsApi } from '@/api/api';

export default function Skills() {
  const [levelFilter, setLevelFilter] = useState('all');
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    searchSkills();
  }, [levelFilter]);

  const searchSkills = async () => {
    try {
      setLoading(true);
      const { data } = await skillsApi.search('');
      let filtered = data;
      
      if (levelFilter !== 'all') {
        filtered = data.filter(skill => skill.level?.toLowerCase() === levelFilter.toLowerCase());
      }
      
      setSkills(filtered);
      setError('');
    } catch (err) {
      setError(err.message || 'Unable to load skills');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { accessor: 'id', label: 'Skill ID', sortable: true },
    { accessor: 'userId', label: 'User ID', sortable: true },
    {
      accessor: 'userName',
      label: 'User Name',
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-slate-900 dark:text-white">
          {row.userName || row.expertName || '—'}
        </span>
      ),
    },
    {
      accessor: 'skillName',
      label: 'Skill',
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-slate-900 dark:text-white">
          {row.skillName || row.name || '—'}
        </span>
      ),
    },
    {
      accessor: 'level',
      label: 'Level',
      sortable: true,
      render: (row) => (
        <Badge tone={row.level === 'Advanced' ? 'high' : row.level === 'Beginner' ? 'low' : 'medium'}>
          {row.level || '—'}
        </Badge>
      ),
    },
    {
      accessor: 'experienceYears',
      label: 'Experience (Years)',
      sortable: true,
      render: (row) => row.experienceYears || '—',
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="User Skills"
        subtitle="Sample rows from the skills table mapped to the users table."
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <Card
        title="Skills Offered (Sample)"
        actions={
          <div className="flex items-center gap-3">
            <label className="text-sm text-slate-600 dark:text-slate-300">Skill Level:</label>
            <select
              value={levelFilter}
              onChange={(event) => setLevelFilter(event.target.value)}
              className="rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-sm focus:border-brand focus:outline-none focus:ring-0 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All Levels</option>
              <option value="advanced">Advanced</option>
              <option value="intermediate">Intermediate</option>
              <option value="beginner">Beginner</option>
            </select>
          </div>
        }
      >
        <Table
          columns={columns}
          data={skills}
          loading={loading}
          emptyMessage="No skills found for the current criteria."
        />
      </Card>
    </div>
  );
}

