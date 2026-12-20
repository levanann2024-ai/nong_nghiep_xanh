import { Link } from 'react-router-dom';

export function Callout({
  title,
  children,
  variant = 'info',
}: {
  title: string;
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning';
}) {
  const styles = {
    info: 'bg-sky-100 border-l-sky-600',
    success: 'bg-emerald-100 border-l-emerald-600',
    warning: 'bg-amber-100 border-l-amber-600',
  };
  const titleColor = {
    info: 'text-sky-900',
    success: 'text-emerald-900',
    warning: 'text-amber-900',
  };
  return (
    <div className={`rounded-r-xl border-l-4 p-5 my-6 ${styles[variant]}`}>
      <h4 className={`font-bold mb-1.5 ${titleColor[variant]}`}>{title}</h4>
      <div className="text-[15px] leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

export function ContentCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md shadow-emerald-100 border border-emerald-100 hover:shadow-lg transition-all duration-300">
      <h4 className="font-bold text-slate-900 mb-2.5 text-lg">{title}</h4>
      <div className="text-slate-700 text-[15px] leading-relaxed">{children}</div>
    </div>
  );
}

export function PageHeading({ roman, title, subtitle }: { roman?: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10 animate-fade-in-up">
      {roman && (
        <div className="flex items-center gap-4 mb-3">
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 flex items-center justify-center shadow-lg shadow-emerald-200">
            <span className="text-white font-bold text-xl">{roman}</span>
          </div>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-slate-600 text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function ImageBlock({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="my-8">
      <div className="rounded-2xl overflow-hidden shadow-lg shadow-slate-200 group">
        <img src={src} alt={alt} loading="lazy" className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <figcaption className="mt-3 text-sm text-slate-500 italic text-center">{caption}</figcaption>
    </figure>
  );
}

export function PageNav({ prev, next }: { prev?: { to: string; label: string }; next?: { to: string; label: string } }) {
  return (
    <nav className="mt-14 pt-8 border-t border-slate-200 flex items-center justify-between gap-4">
      {prev ? (
        <Link to={prev.to} className="group flex items-center gap-3 text-left">
          <span className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors">
            <span className="text-slate-400 group-hover:text-emerald-700 transition-colors text-lg">←</span>
          </span>
          <span>
            <span className="block text-xs text-slate-500 uppercase tracking-wide font-semibold">Phần trước</span>
            <span className="text-sm font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors">{prev.label}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.to} className="group flex items-center gap-3 text-right">
          <span>
            <span className="block text-xs text-slate-500 uppercase tracking-wide font-semibold">Phần tiếp theo</span>
            <span className="text-sm font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors">{next.label}</span>
          </span>
          <span className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors">
            <span className="text-slate-400 group-hover:text-emerald-700 transition-colors text-lg">→</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export function SubHeading({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <h3 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-3">
      <span className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-sm">{num}</span>
      {children}
    </h3>
  );
}
