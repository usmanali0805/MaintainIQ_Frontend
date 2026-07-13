import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import { Loader, EmptyState, inputClass } from '../components/ui';
import StatusBadge from '../components/StatusBadge';
import { ISSUE_PRIORITY_LED, timeAgo } from '../lib/format';

const STATUS_OPTIONS = ['Reported', 'Assigned', 'Inspection Started', 'Maintenance In Progress', 'Waiting for Parts', 'Resolved', 'Closed', 'Reopened'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High', 'Critical'];

const Issues = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (status) params.status = status;
    if (priority) params.priority = priority;
    api.get('/issues', { params }).then((res) => {
      setIssues(res.data.data);
      setLoading(false);
    });
  }, [status, priority]);

  return (
    <div>
      <div className="mb-6">
        <p className="font-mono text-[11px] tracking-widest text-accent mb-1">WORK QUEUE</p>
        <h1 className="font-display font-bold text-2xl text-ink">Issues</h1>
      </div>

      <div className="flex gap-3 mb-6">
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputClass} max-w-[220px]`}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className={`${inputClass} max-w-[180px]`}>
          <option value="">All priorities</option>
          {PRIORITY_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {loading ? (
        <Loader label="Pulling the work queue" />
      ) : issues.length === 0 ? (
        <EmptyState title="No issues match this filter" description="Try clearing filters, or wait for a QR scan report." />
      ) : (
        <div className="border border-hairline rounded-md overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-raised text-faint font-mono text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3">Issue</th>
                <th className="text-left px-4 py-3">Asset</th>
                <th className="text-left px-4 py-3">Priority</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Reported</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((issue) => (
                <tr key={issue._id} className="border-t border-hairline hover:bg-raised/50 transition-colors">
                  <td className="px-4 py-3">
                    <Link to={`/admin/issues/${issue._id}`} className="text-ink hover:text-accent font-medium">
                      {issue.title}
                    </Link>
                    <p className="text-xs font-mono text-faint">{issue.issueNumber}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {issue.asset?.name}
                    <p className="text-xs font-mono text-faint">{issue.asset?.assetCode}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={issue.priority} ledStatus={ISSUE_PRIORITY_LED[issue.priority]} />
                  </td>
                  <td className="px-4 py-3 text-muted font-mono text-xs">{issue.status}</td>
                  <td className="px-4 py-3 text-faint font-mono text-xs">{timeAgo(issue.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Issues;
