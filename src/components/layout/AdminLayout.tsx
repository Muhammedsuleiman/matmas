import { Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tag, Layers, Settings, LogOut } from 'lucide-react';
import { signOut } from '../../services/auth';
import { Spinner } from '../ui/Spinner';

const sidebarLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { to: '/admin/products', icon: Package, label: 'Products' },
  { to: '/admin/categories', icon: Tag, label: 'Categories' },
  { to: '/admin/age-groups', icon: Layers, label: 'Age Groups' },
  { to: '/admin/settings', icon: Settings, label: 'Store Settings' },
];

export default function AdminLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    navigate('/admin/login');
    return null;
  }

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-warm-100 flex">
      <aside className="hidden lg:flex w-64 bg-bark-800 text-white flex-col fixed inset-y-0 left-0 z-40">
        <div className="p-6">
          <Link to="/admin" className="text-lg font-heading font-bold">
            Matmas Admin
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {sidebarLinks.map(link => {
            const Icon = link.icon;
            const isActive = link.exact ? location.pathname === link.to : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'bg-white/10 text-white' : 'text-warm-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-bark-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-warm-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64">
        <header className="bg-white border-b border-bark-200 px-6 py-4 lg:hidden">
          <div className="flex items-center justify-between">
            <Link to="/admin" className="text-lg font-heading font-bold text-bark-800">Matmas Admin</Link>
            <button onClick={handleLogout} className="text-sm text-bark-600 hover:text-bark-800">Sign Out</button>
          </div>
          <nav className="flex gap-2 mt-3 overflow-x-auto pb-2">
            {sidebarLinks.map(link => {
              const Icon = link.icon;
              const isActive = link.exact ? location.pathname === link.to : location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive ? 'bg-bark-700 text-white' : 'bg-warm-100 text-bark-600 hover:bg-warm-200'
                  }`}
                >
                  <Icon size={14} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
