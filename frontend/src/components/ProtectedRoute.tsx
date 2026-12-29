import { LockKeyhole, LoaderCircle, Sprout } from 'lucide-react';
import type { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading, authError, openAuthModal } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[45vh] flex-col items-center justify-center text-emerald-800">
        <LoaderCircle className="h-8 w-8 animate-spin" />
        <p className="mt-3 text-sm font-medium">Đang kiểm tra phiên đăng nhập...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <section className="mx-auto my-12 max-w-lg rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-lg sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          {authError ? <LockKeyhole className="h-8 w-8" /> : <Sprout className="h-8 w-8" />}
        </div>
        <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
          {authError ? 'Không thể kiểm tra đăng nhập' : 'Đăng nhập để tiếp tục học'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {authError ?? 'Đăng nhập hoặc tạo tài khoản miễn phí để mở toàn bộ nội dung bài học và sử dụng trợ lý AI.'}
        </p>
        <button
          type="button"
          onClick={openAuthModal}
          className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-800"
        >
          Đăng nhập / Đăng ký
        </button>
      </section>
    );
  }

  return children;
}
