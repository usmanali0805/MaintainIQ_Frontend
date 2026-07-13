import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import { Card, Loader, Button } from '../components/ui';
import StatusBadge from '../components/StatusBadge';
import { ASSET_STATUS_LED, formatDate, timeAgo } from '../lib/format';
import { Download, ExternalLink, Copy, Check } from 'lucide-react';

const AssetDetail = () => {
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const [history, setHistory] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get(`/assets/${id}`),
      api.get(`/history/asset/${id}`),
      api.get(`/maintenance/asset/${id}`),
    ]).then(([a, h, m]) => {
      setAsset(a.data.data);
      setHistory(h.data.data);
      setMaintenance(m.data.data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader label="Reading nameplate" />;
  if (!asset) return null;

  const led = ASSET_STATUS_LED[asset.status] || 'off';

  const copyLink = () => {
    navigator.clipboard.writeText(asset.publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <Link to="/admin/assets" className="text-xs font-mono text-muted hover:text-accent mb-4 inline-block">
        ← Back to registry
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: nameplate + QR */}
        <Card className="p-6 relative lg:col-span-1 h-fit">
          <span className="rivet top-2 left-2" />
          <span className="rivet top-2 right-2" />
          <span className="rivet bottom-2 left-2" />
          <span className="rivet bottom-2 right-2" />

          <p className="font-mono text-[11px] tracking-widest text-accent mb-1">{asset.assetCode}</p>
          <h1 className="font-display font-bold text-xl text-ink mb-3">{asset.name}</h1>
          <StatusBadge status={asset.status} ledStatus={led} className="mb-5" />

          {asset.qrCodeUrl && (
            <div className="bg-white rounded p-3 mb-4 flex items-center justify-center">
              <img src={asset.qrCodeUrl} alt="Asset QR code" className="w-40 h-40" />
            </div>
          )}

          <div className="flex gap-2 mb-5">
            <a href={asset.qrCodeUrl} download={`${asset.assetCode}-qr.png`} className="flex-1">
              <Button variant="secondary" className="w-full text-xs">
                <Download size={14} /> Download QR
              </Button>
            </a>
            <Button variant="secondary" className="text-xs" onClick={copyLink}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </Button>
            <a href={asset.publicUrl} target="_blank" rel="noreferrer">
              <Button variant="secondary" className="text-xs">
                <ExternalLink size={14} />
              </Button>
            </a>
          </div>

          <div className="space-y-3 text-sm border-t border-hairline pt-4">
            <Row label="Category" value={asset.category} />
            <Row label="Location" value={asset.location} />
            <Row label="Condition" value={asset.condition} />
            <Row label="Model" value={asset.model || '—'} />
            <Row label="Last Service" value={formatDate(asset.lastServiceDate)} />
            <Row label="Next Service" value={formatDate(asset.nextServiceDate)} />
            <Row label="Technician" value={asset.assignedTechnician?.name || 'Unassigned'} />
          </div>
        </Card>

        {/* Right: history + maintenance */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-5">
            <h2 className="font-display font-semibold text-ink mb-4">Activity Timeline</h2>
            {history.length === 0 ? (
              <p className="text-sm text-faint">No activity recorded yet.</p>
            ) : (
              <ol className="relative border-l border-hairline pl-5 space-y-5">
                {history.map((h) => (
                  <li key={h._id} className="relative">
                    <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-accent" />
                    <p className="text-sm text-ink">{h.action}</p>
                    <p className="text-xs font-mono text-faint mt-0.5">
                      {h.actorLabel || 'System'} · {timeAgo(h.createdAt)}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="font-display font-semibold text-ink mb-4">Maintenance Records</h2>
            {maintenance.length === 0 ? (
              <p className="text-sm text-faint">No maintenance performed yet.</p>
            ) : (
              <div className="space-y-4">
                {maintenance.map((m) => (
                  <div key={m._id} className="border border-hairline rounded p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-ink">{m.issue?.issueNumber}</p>
                      <span className="text-xs font-mono text-muted">{formatDate(m.completedAt)}</span>
                    </div>
                    <p className="text-sm text-muted mb-2">{m.workPerformed}</p>
                    <div className="flex items-center gap-4 text-xs font-mono text-faint">
                      <span>Tech: {m.technician?.name}</span>
                      <span>Cost: Rs. {m.totalCost}</span>
                      <span>Condition: {m.finalCondition}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

const Row = ({ label, value }) => (
  <div className="flex items-center justify-between">
    <span className="text-faint font-mono text-xs uppercase tracking-wide">{label}</span>
    <span className="text-ink text-sm text-right">{value}</span>
  </div>
);

export default AssetDetail;
