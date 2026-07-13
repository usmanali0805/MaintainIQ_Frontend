import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import { Card, Loader, Button } from '../components/ui';
import StatusBadge from '../components/StatusBadge';
import MaintenanceForm from '../components/MaintenanceForm';
import { ISSUE_PRIORITY_LED, formatDateTime } from '../lib/format';
import { useAuth } from '../context/AuthContext';
import { Sparkles, UserPlus } from 'lucide-react';

const NEXT_STATUS_OPTIONS = {
  Reported: ['Assigned', 'Inspection Started'],
  Assigned: ['Inspection Started'],
  'Inspection Started': ['Maintenance In Progress', 'Waiting for Parts'],
  'Maintenance In Progress': ['Waiting for Parts', 'Resolved'],
  'Waiting for Parts': ['Maintenance In Progress'],
  Resolved: ['Closed', 'Reopened'],
  Closed: ['Reopened'],
  Reopened: ['Assigned', 'Inspection Started'],
};

const IssueDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [issue, setIssue] = useState(null);
  const [maintenance, setMaintenance] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionError, setActionError] = useState('');
  const [selectedTech, setSelectedTech] = useState('');
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false);

  const load = async () => {
    const [issueRes, maintRes] = await Promise.all([
      api.get(`/issues/${id}`),
      api.get(`/maintenance/issue/${id}`),
    ]);
    setIssue(issueRes.data.data);
    setMaintenance(maintRes.data.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
    if (user?.role === 'admin') {
      api.get('/users', { params: { role: 'technician' } }).then((res) => setTechnicians(res.data.data));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAssign = async () => {
    if (!selectedTech) return;
    setActionError('');
    try {
      await api.put(`/issues/${id}/assign`, { technicianId: selectedTech });
      load();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Could not assign technician');
    }
  };

  const handleStatusChange = async (status) => {
    setActionError('');
    try {
      await api.put(`/issues/${id}/status`, { status });
      load();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Could not update status');
    }
  };

  if (loading) return <Loader label="Opening work order" />;
  if (!issue) return null;

  const nextOptions = NEXT_STATUS_OPTIONS[issue.status] || [];

  return (
    <div>
      <Link to="/admin/issues" className="text-xs font-mono text-muted hover:text-accent mb-4 inline-block">
        ← Back to work queue
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-mono text-[11px] tracking-widest text-accent mb-1">{issue.issueNumber}</p>
                <h1 className="font-display font-bold text-xl text-ink">{issue.title}</h1>
              </div>
              <StatusBadge status={issue.priority} ledStatus={ISSUE_PRIORITY_LED[issue.priority]} />
            </div>
            <p className="text-sm text-muted mb-4">{issue.description}</p>
            <div className="flex items-center gap-4 text-xs font-mono text-faint">
              <span>Asset: {issue.asset?.name} ({issue.asset?.assetCode})</span>
              <span>Reported {formatDateTime(issue.createdAt)}</span>
            </div>
            {issue.reporterName && (
              <p className="text-xs font-mono text-faint mt-1">
                By {issue.reporterName} {issue.reporterContact && `· ${issue.reporterContact}`}
              </p>
            )}
          </Card>

          {issue.aiSuggestion?.title && (
            <Card className="p-6 border-accent/30">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-accent" />
                <h2 className="font-display font-semibold text-ink">AI Triage Suggestion</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-sm mb-3">
                <div>
                  <p className="text-faint font-mono text-xs uppercase">Category</p>
                  <p className="text-ink">{issue.aiSuggestion.category}</p>
                </div>
                <div>
                  <p className="text-faint font-mono text-xs uppercase">Priority</p>
                  <p className="text-ink">{issue.aiSuggestion.priority}</p>
                </div>
              </div>
              {issue.aiSuggestion.possibleCauses?.length > 0 && (
                <div className="mb-3">
                  <p className="text-faint font-mono text-xs uppercase mb-1">Possible Causes</p>
                  <ul className="text-sm text-muted list-disc list-inside space-y-0.5">
                    {issue.aiSuggestion.possibleCauses.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              )}
              {issue.aiSuggestion.initialChecks?.length > 0 && (
                <div>
                  <p className="text-faint font-mono text-xs uppercase mb-1">Initial Checks</p>
                  <ul className="text-sm text-muted list-disc list-inside space-y-0.5">
                    {issue.aiSuggestion.initialChecks.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              )}
            </Card>
          )}

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-ink">Maintenance Records</h2>
              {(user?.role === 'technician' || user?.role === 'admin') && issue.status !== 'Closed' && (
                <Button variant="secondary" className="text-xs" onClick={() => setShowMaintenanceForm((s) => !s)}>
                  {showMaintenanceForm ? 'Cancel' : '+ Add Record'}
                </Button>
              )}
            </div>

            {showMaintenanceForm && (
              <div className="mb-5 pb-5 border-b border-hairline">
                <MaintenanceForm
                  issueId={issue._id}
                  onSaved={() => {
                    setShowMaintenanceForm(false);
                    load();
                  }}
                />
              </div>
            )}

            {maintenance.length === 0 ? (
              <p className="text-sm text-faint">No maintenance recorded for this issue yet.</p>
            ) : (
              <div className="space-y-3">
                {maintenance.map((m) => (
                  <div key={m._id} className="border border-hairline rounded p-4 text-sm">
                    <p className="text-ink mb-1">{m.workPerformed}</p>
                    <p className="text-muted text-xs mb-2">{m.inspectionNotes}</p>
                    <div className="flex gap-4 text-xs font-mono text-faint">
                      <span>Cost: Rs. {m.totalCost}</span>
                      <span>Condition: {m.finalCondition}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="font-display font-semibold text-ink mb-4">Status</h2>
            <StatusBadge status={issue.status} ledStatus="info" className="mb-4 w-full justify-center py-2" />

            {actionError && (
              <p className="text-xs text-led-critical bg-led-critical/10 border border-led-critical/30 rounded px-3 py-2 mb-3">
                {actionError}
              </p>
            )}

            {nextOptions.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase text-muted mb-1">Move to</p>
                {nextOptions.map((opt) => (
                  <Button key={opt} variant="secondary" className="w-full text-xs justify-start" onClick={() => handleStatusChange(opt)}>
                    {opt}
                  </Button>
                ))}
              </div>
            )}
          </Card>

          {user?.role === 'admin' && (
            <Card className="p-5">
              <h2 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                <UserPlus size={16} className="text-accent" /> Assignment
              </h2>
              {issue.assignedTo ? (
                <p className="text-sm text-ink mb-3">Assigned to <strong>{issue.assignedTo.name}</strong></p>
              ) : (
                <p className="text-sm text-faint mb-3">Not yet assigned</p>
              )}
              <select
                value={selectedTech}
                onChange={(e) => setSelectedTech(e.target.value)}
                className="w-full bg-raised border border-hairline rounded px-3 py-2.5 text-sm text-ink mb-2"
              >
                <option value="">Select technician</option>
                {technicians.map((t) => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
              <Button className="w-full" onClick={handleAssign} disabled={!selectedTech}>
                Assign
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssueDetail;
