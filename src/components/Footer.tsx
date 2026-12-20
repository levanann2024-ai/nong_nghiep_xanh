import { Link } from 'react-router-dom';
import { navSections } from '@/data/lessonContent';

export default function Footer() {
  return (
    <footer className="mt-16 bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-900 text-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="font-bold text-lg">Nông nghiệp sạch</span>
            </div>
            <p className="text-sm text-emerald-100/80 leading-relaxed">
              Bài giảng tương tác về dinh dưỡng khoáng, năng suất cây trồng và nền nông nghiệp bền vững.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-emerald-200">Nội dung bài học</h3>
            <ul className="space-y-2 text-sm text-emerald-100/80">
              {navSections.filter((s) => s.path !== '/').map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="hover:text-white transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-emerald-200">Thông tin trình bày</h3>
            <ul className="space-y-2 text-sm text-emerald-100/80">
              <li>Môn: Sinh học 11</li>
              <li>Phục vụ giảng dạy & học tập</li>
              <li>Tối ưu cho trình chiếu projector</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-emerald-700/50 text-center text-sm text-emerald-200/70">
          © 2026 Bài giảng Sinh học 11 — Dinh dưỡng khoáng & Nông nghiệp sạch. Phục vụ mục đích giáo dục.
        </div>
      </div>
    </footer>
  );
}
