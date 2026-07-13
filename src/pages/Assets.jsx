import { useEffect, useState } from 'react';
import api from '../lib/api';
import { Button, Loader, EmptyState, inputClass } from '../components/ui';
import AssetPlate from '../components/AssetPlate';
import Modal from '../components/Modal';
import CreateAssetForm from '../components/CreateAssetForm';
import { Plus, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STATUS_OPTIONS = ['Operational', 'Issue Reported', 'Under Inspection', 'Under Maintenance', 'Out of Service', 'Retired'];

const Assets = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const fetchAssets = async () => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (status) params.status = status;
    const res = await api.get('/assets', { params });
    setAssets(res.data.data);
    setLoading(false);
  };

  useEffect(() => {
    const timeout = setTimeout(fetchAssets, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, status]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-accent mb-1">ASSET REGISTRY</p>
          <h1 className="font-display font-bold text-2xl text-ink">Assets</h1>
        </div>
        {user?.role === 'admin' && (
          <Button onClick={() => setShowCreate(true)}>
            <Plus size={16} /> Register Asset
          </Button>
        )}
      </div>

      <div className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, code, category..."
            className={`${inputClass} pl-9`}
          />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputClass} max-w-[200px]`}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader label="Reading asset registry" />
      ) : assets.length === 0 ? (
        <EmptyState title="No assets found" description="Register your first asset to generate its QR nameplate." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {assets.map((asset) => (
            <AssetPlate key={asset._id} asset={asset} />
          ))}
        </div>
      )}

      {showCreate && (
        <Modal title="Register a new asset" eyebrow="NEW NAMEPLATE" onClose={() => setShowCreate(false)}>
          <CreateAssetForm
            onCreated={() => {
              setShowCreate(false);
              fetchAssets();
            }}
            onCancel={() => setShowCreate(false)}
          />
        </Modal>
      )}
    </div>
  );
};

export default Assets;
