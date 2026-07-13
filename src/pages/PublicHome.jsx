import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const PublicHome = () => {
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim()) navigate(`/asset/${code.trim().toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4">
      <div className="w-full max-w-sm text-center">
        <div className="flex items-center gap-2 justify-center mb-2">
          <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_3px_rgba(242,183,5,0.5)]" />
          <span className="font-display font-bold text-2xl text-ink tracking-tight">MaintainIQ</span>
        </div>
        <p className="text-muted text-sm mb-8">Scan. Report. Diagnose. Maintain.</p>

        <form onSubmit={handleSubmit} className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter asset code, e.g. AST-7K2F9Q"
            className="w-full bg-panel border border-hairline rounded px-3 py-3 pl-9 text-sm font-mono text-ink placeholder:text-faint focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30"
          />
        </form>
        <p className="text-xs text-faint font-mono mt-3">No QR reader handy? Type the code from the asset's nameplate.</p>

        <Link to="/login" className="text-xs text-accent hover:underline font-mono mt-8 inline-block">
          Staff sign in →
        </Link>
      </div>
    </div>
  );
};

export default PublicHome;
