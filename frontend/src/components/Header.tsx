import { Link, NavLink } from 'react-router-dom';
import { LogIn, LogOut, Sprout, UserRound } from 'lucide-react';
import { useState } from 'react';
import { navSections } from '@/data/lessonContent';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';

export default function Header() {
  const { user, loading, openAuthModal } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setAuthError(`Không thể đăng xuất: ${error.message}`);
      return;
    }
    setAuthError(null);
  };

  return (
    <header className="sticky top-0 z-50 bg-emerald-700 border-b border-emerald-600 shadow-md text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 min-w-0 group">
            <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-white/15 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-lime-200" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-lime-200 uppercase tracking-wider">Sinh học 11 - Chuyên đề 1</p>
              <h1 className="text-sm sm:text-base font-bold text-white truncate max-w-[200px] sm:max-w-md lg:max-w-2xl">
                Dinh dưỡng khoáng & Nông nghiệp sạch
              </h1>
            </div>
          </Link>
          {!loading && (user ? (
            <div className="flex items-center gap-2">
              <span className="hidden max-w-48 items-center gap-2 truncate text-sm text-emerald-100 sm:flex">
                <UserRound className="h-4 w-4 flex-shrink-0" />
                {user.user_metadata?.full_name || user.email}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Đăng xuất adadh</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-900 transition hover:bg-white sm:px-4"
            >
              <LogIn className="h-4 w-4" />
              Đăng nhập
            </button>
          ))}
        </div>
        {authError && <p role="alert" className="pb-2 text-right text-xs text-rose-200">{authError}</p>}
        <nav className="flex items-center gap-1 pb-3 overflow-x-auto">
          {navSections.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-md ${
                  isActive
                    ? 'bg-white text-emerald-800 font-semibold shadow-sm'
                    : 'bg-transparent text-white/90 hover:bg-white/15 hover:text-white'
                }`
              }
            >
              {item.shortLabel}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}