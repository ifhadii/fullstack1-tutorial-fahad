import { Link, useLocation } from 'react-router-dom';
import { cn } from '@utils/cn';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/appraisal-templates', label: 'Appraisal Templates' },
    { path: '/appraisals', label: 'Appraisals' },
    { path: '/energy-point-rules', label: 'Energy Rules' },
    { path: '/energy-point-logs', label: 'Energy Logs' },
    { path: '/manual-reviews', label: 'Manual Reviews' },
    { path: '/leaderboard', label: 'Leaderboard' },
  ];

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                    isActive
                      ? 'bg-gray-800 text-white font-medium border-l-2 border-blue-500'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

