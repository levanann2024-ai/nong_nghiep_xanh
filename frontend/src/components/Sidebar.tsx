import { NavLink } from 'react-router-dom';
import { navSections } from '@/data/lessonContent';

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-72 flex-shrink-0">
      <div className="sticky top-36 pr-4">
        <div className="bg-white rounded-2xl shadow-md shadow-emerald-100 border border-emerald-100 p-5">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">Mục lục bài học</h2>
          <div className="h-px bg-slate-100 mb-4" />
          <nav className="space-y-1.5">
            {navSections.map((section) => (
              <NavLink
                key={section.path}
                to={section.path}
                end={section.path === '/'}
                className={({ isActive }) =>
                  `block px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 border ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 shadow-sm'
                      : 'text-slate-700 hover:bg-slate-50 border-transparent'
                  }`
                }
              >
                <span className="block leading-snug">{section.label}</span>
                <span className="block text-xs text-slate-500 mt-0.5 font-normal">{section.description}</span>
              </NavLink>
            ))}
          </nav>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-500 leading-relaxed">Chọn mục để chuyển đến trang tương ứng trong bài học.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
