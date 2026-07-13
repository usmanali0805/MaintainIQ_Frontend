import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import { Loader } from '../components/ui';
import StatusLED from '../components/StatusLED';
import ReportIssueForm from '../components/ReportIssueForm';
import { ASSET_STATUS_LED, formatDate, timeAgo } from '../lib/format';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

const PublicAsset = () => {
  const { assetCode } = useParams();
  const [asset, setAsset] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState('view'); // view | report | success
  const [submittedIssue, setSubmittedIssue] = useState(null);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    api
      .get(`/assets/public/${assetCode}`)
      .then((res) => setAsset(res.data.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [assetCode]);

  if (loading) return <div className="min-h-screen bg-base flex items-center justify-center"><Loader label="Reading nameplate" /></div>;

  if (notFound) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center px-4 text-center">
        <div>
          <p className="font-mono text-led-critical text-sm mb-2">ASSET NOT FOUND</p>
          <p className="text-muted text-sm mb-6">No asset matches code "{assetCode}". Check the code and try again.</p>
          <Link to="/" className="text-accent text-sm hover:underline">← Back to lookup</Link>
        </div>
      </div>
    );
  }

  const led = ASSET_STATUS_LED[asset.status] || 'off';
  const retired = asset.status === 'Retired';

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 justify-center mb-6">
          <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(242,183,5,0.5)]" />
          <span className="font-display font-bold text-lg text-ink tracking-tight">MaintainIQ</span>
        </div>

        <div className="relative rounded-md border border-hairline bg-panel shadow-plate p-6 pt-7">
          <span className="rivet top-2 left-2" />
          <span className="rivet top-2 right-2" />
          <span className="rivet bottom-2 left-2" />
          <span className="rivet bottom-2 right-2" />

          {mode === 'success' ? (
            <div className="text-center py-6">
              <CheckCircle2 size={40} className="text-led-operational mx-auto mb-4" />
              <h2 className="font-display font-semibold text-lg text-ink mb-2">Report submitted</h2>
              <p className="text-sm text-muted mb-4">
                Issue <span className="font-mono text-accent">{submittedIssue?.issueNumber}</span> has been logged against this asset. A technician will be assigned shortly.
              </p>
              <button onClick={() => setMode('view')} className="text-sm text-accent hover:underline">
                ← Back to asset page
              </button>
            </div>
          ) : mode === 'report' ? (
            <>
              <button onClick={() => setMode('view')} className="flex items-center gap-1 text-xs text-muted hover:text-ink mb-4">
                <ArrowLeft size={14} /> Back
              </button>
              <p className="font-mono text-[11px] tracking-widest text-accent mb-1">REPORT ISSUE</p>
              <h1 className="font-display font-semibold text-lg text-ink mb-5">{asset.name}</h1>
              <ReportIssueForm
                assetCode={asset.assetCode}
                onSubmitted={(issue) => {
                  setSubmittedIssue(issue);
                  setMode('success');
                }}
              />
            </>
          ) : (
            <>
              <p className="font-mono text-[11px] tracking-widest text-accent mb-1">{asset.assetCode}</p>
              <div className="flex items-start justify-between mb-4">
                <h1 className="font-display font-bold text-xl text-ink">{asset.name}</h1>
                <StatusLED status={led} size="lg" />
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-5">
                <Row label="Category" value={asset.category} />
                <Row label="Location" value={asset.location} />
                <Row label="Condition" value={asset.condition} />
                <Row label="Status" value={asset.status} />
                <Row label="Last Service" value={formatDate(asset.lastServiceDate)} />
                <Row label="Next Service" value={formatDate(asset.nextServiceDate)} />
              </div>

              {asset.recentActivity?.length > 0 && (
                <div className="border-t border-hairline pt-4 mb-5">
                  <p className="text-xs font-mono uppercase text-muted mb-2">Recent Activity</p>
                  <ul className="space-y-1.5">
                    {asset.recentActivity.slice(0, 3).map((h) => (
                      <li key={h._id} className="text-xs text-muted flex justify-between">
                        <span>{h.action}</span>
                        <span className="text-faint font-mono">{timeAgo(h.createdAt)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {retired ? (
                <p className="text-xs text-faint text-center border border-hairline rounded py-3">
                  This asset is retired and no longer accepts new reports.
                </p>
              ) : (
                <button
                  onClick={() => setMode('report')}
                  className="w-full bg-accent text-base font-semibold py-3 rounded hover:bg-accent-dim transition-colors"
                >
                  Report an Issue
                </button>
              )}
            </>
          )}
        </div>

        <p className="text-center text-xs text-faint font-mono mt-6">
          <Link to="/" className="hover:text-accent">Look up another asset</Link>
        </p>
      </div>
    </div>
  );
};

const Row = ({ label, value }) => (
  <div>
    <p className="text-faint font-mono text-[10px] uppercase tracking-wide">{label}</p>
    <p className="text-ink/90">{value}</p>
  </div>
);

export default PublicAsset;
