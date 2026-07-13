import { Link } from 'react-router-dom';
import StatusLED from './StatusLED';
import { ASSET_STATUS_LED } from '../lib/format';

// The visual signature of MaintainIQ: every asset renders as a riveted metal
// nameplate, echoing the physical tags this platform digitizes.
const AssetPlate = ({ asset }) => {
  const led = ASSET_STATUS_LED[asset.status] || 'off';

  return (
    <Link
      to={`/admin/assets/${asset._id}`}
      className="group relative block rounded-md border border-hairline bg-panel shadow-plate p-4 pt-5 hover:border-accent/50 transition-colors"
    >
      {/* Rivets */}
      <span className="rivet top-2 left-2" />
      <span className="rivet top-2 right-2" />
      <span className="rivet bottom-2 left-2" />
      <span className="rivet bottom-2 right-2" />

      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-accent">{asset.assetCode}</p>
          <h3 className="font-display font-semibold text-ink text-base mt-0.5 group-hover:text-accent transition-colors">
            {asset.name}
          </h3>
        </div>
        <StatusLED status={led} size="lg" />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-mono text-muted mb-3">
        <div>
          <p className="text-faint uppercase text-[10px] tracking-wide">Category</p>
          <p className="text-ink/80 truncate">{asset.category}</p>
        </div>
        <div>
          <p className="text-faint uppercase text-[10px] tracking-wide">Location</p>
          <p className="text-ink/80 truncate">{asset.location}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-hairline/70">
        <span className="text-[11px] font-mono text-muted">{asset.status}</span>
        {asset.assignedTechnician?.name && (
          <span className="text-[11px] font-mono text-faint truncate max-w-[100px]">
            {asset.assignedTechnician.name}
          </span>
        )}
      </div>
    </Link>
  );
};

export default AssetPlate;
