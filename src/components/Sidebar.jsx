import { NavLink } from 'react-router-dom';
import { LayoutGrid, Boxes, Wrench, ClipboardList, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItem =
  'flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <aside className="w-60 shrink-0 bg-panel border-r border-hairline flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-hairline">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(242,183,5,0.5)]" />
          <span className="font-display font-bold text-lg tracking-tight text-ink">MaintainIQ</span>
        </div>
        <p className="text-[11px] font-mono text-faint mt-1 uppercase tracking-wider">
          {isAdmin ? 'Admin Console' : 'Technician Panel'}
        </p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `${navItem} ${isActive ? 'bg-accent/10 text-accent border border-accent/30' : 'text-muted hover:text-ink hover:bg-raised'}`
          }
        >
          <LayoutGrid size={17} /> Dashboard
        </NavLink>
        <NavLink
          to="/admin/assets"
          className={({ isActive }) =>
            `${navItem} ${isActive ? 'bg-accent/10 text-accent border border-accent/30' : 'text-muted hover:text-ink hover:bg-raised'}`
          }
        >
          <Boxes size={17} /> Assets
        </NavLink>
        <NavLink
          to="/admin/issues"
          className={({ isActive }) =>
            `${navItem} ${isActive ? 'bg-accent/10 text-accent border border-accent/30' : 'text-muted hover:text-ink hover:bg-raised'}`
          }
        >
          <ClipboardList size={17} /> Issues
        </NavLink>
        {isAdmin && (
          <NavLink
            to="/admin/technicians"
            className={({ isActive }) =>
              `${navItem} ${isActive ? 'bg-accent/10 text-accent border border-accent/30' : 'text-muted hover:text-ink hover:bg-raised'}`
            }
          >
            <Wrench size={17} /> Technicians
          </NavLink>
        )}
      </nav>

      <div className="px-3 py-4 border-t border-hairline">
        <div className="px-3 py-2 mb-2">
          <p className="text-sm text-ink font-medium truncate">{user?.name}</p>
          <p className="text-xs text-faint font-mono truncate">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded text-sm text-muted hover:text-led-critical hover:bg-led-critical/10 transition-colors"
        >
          <LogOut size={16} /> Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
