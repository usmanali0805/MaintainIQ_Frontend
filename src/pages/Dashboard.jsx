import { useEffect, useState } from 'react';
import api from '../lib/api';
import { Card, Loader } from '../components/ui';
import StatusLED from '../components/StatusLED';
import { AlertTriangle, Boxes, ClipboardList, UserX, CheckCircle2, TrendingDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ icon: Icon, label, value, led, accent }) => (
  <Card className="p-5 relative">
    <div className="flex items-start justify-between">
      <div className={`p-2 rounded ${accent ? 'bg-accent/10 text-accent' : 'bg-raised text-muted'}`}>
        <Icon size={18} />
      </div>
      {led && <StatusLED status={led} />}
    </div>
    <p className="text-3xl font-display font-bold text-ink mt-4">{value}</p>
    <p className="text-xs font-mono uppercase tracking-wide text-muted mt-1">{label}</p>
  </Card>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/dashboard/summary')
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Pulling operational data" />;
  if (!data) return null;

  const statusCounts = Object.fromEntries((data.assetsByStatus || []).map((s) => [s._id, s.count]));

  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-[11px] tracking-widest text-accent mb-1">CONTROL ROOM</p>
        <h1 className="font-display font-bold text-2xl text-ink">Operations Overview</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Boxes} label="Total Assets" value={data.totalAssets} accent />
        <StatCard icon={ClipboardList} label="Open Issues" value={data.openIssues} led="warning" />
        <StatCard icon={AlertTriangle} label="Critical Issues" value={data.criticalIssues} led="critical" />
        <StatCard icon={UserX} label="Unassigned" value={data.unassignedIssues} led="info" />
        <StatCard icon={CheckCircle2} label="Resolved This Month" value={data.resolvedThisMonth} led="operational" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-5">
          <h2 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
            <Boxes size={16} className="text-accent" /> Assets by Status
          </h2>
          <div className="space-y-2.5">
            {Object.entries(statusCounts).length === 0 && (
              <p className="text-sm text-faint">No assets registered yet.</p>
            )}
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between text-sm">
                <span className="text-muted font-mono">{status}</span>
                <span className="text-ink font-mono font-semibold">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
            <TrendingDown size={16} className="text-led-critical" /> Top Failing Assets
          </h2>
          <div className="space-y-2.5">
            {(data.topFailingAssets || []).length === 0 && (
              <p className="text-sm text-faint">No recurring failures detected yet.</p>
            )}
            {(data.topFailingAssets || []).map((item) => (
              <Link
                key={item._id}
                to={`/admin/assets/${item._id}`}
                className="flex items-center justify-between text-sm hover:bg-raised rounded px-2 py-1.5 -mx-2 transition-colors"
              >
                <div>
                  <p className="text-ink">{item.asset?.name}</p>
                  <p className="text-faint font-mono text-xs">{item.asset?.assetCode}</p>
                </div>
                <span className="font-mono text-led-critical font-semibold">{item.issueCount}×</span>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
