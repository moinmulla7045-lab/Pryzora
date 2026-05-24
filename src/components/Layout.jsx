import { Home, Settings, Trophy, Wallet, Zap } from 'lucide-react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const titles = {
  '/': 'pryzpro',
  '/games': 'Games Arena',
  '/games/math-blitz': 'Math Blitz',
  '/tournaments': 'Tournaments',
  '/wallet': 'Wallet',
  '/profile': 'Profile',
  '/settings': 'Settings',
};

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const title = titles[location.pathname] || 'pryzpro';

  return (
    <div className="min-h-screen bg-darkBg text-white">
      <header className="fixed top-0 z-30 h-16 w-full border-b border-white/10 bg-[rgba(15,14,23,0.85)] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-md items-center justify-between px-4">
          <button type="button" onClick={() => navigate('/settings')} className="text-gray-300">
            <Settings size={20} />
          </button>

          <div className="flex items-center gap-2">
            <Zap size={18} className="text-neon" />
            <h1
              className="text-lg font-bold"
              style={{
                background: 'linear-gradient(90deg, #7C3AED, #06B6D4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-electric to-cyanGlow font-semibold"
          >
            {user?.avatar || '??'}
          </button>
        </div>
      </header>

      <main className="page-enter mx-auto max-w-md px-4 pb-24 pt-16">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 z-30 h-20 w-full border-t border-white/10 bg-[rgba(26,24,51,0.95)] backdrop-blur-md">
        <div className="mx-auto grid h-full max-w-md grid-cols-4">
          {[
            { to: '/', label: 'Home', icon: Home, end: true },
            { to: '/games', label: 'Games', icon: Zap },
            { to: '/tournaments', label: 'Events', icon: Trophy },
            { to: '/wallet', label: 'Wallet', icon: Wallet },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-xs font-semibold transition ${
                  isActive ? 'scale-110 text-electric' : 'text-gray-600'
                }`
              }
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
