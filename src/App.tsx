import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';
import AIAssistant from '@/components/AIAssistant';
import AITutorPage from '@/pages/AITutorPage';
import HomePage from '@/pages/HomePage';
import KhaiNiemPage from '@/pages/KhaiNiemPage';
import NguyenTacPage from '@/pages/NguyenTacPage';
import BienPhapPage from '@/pages/BienPhapPage';
import ProtectedRoute from '@/components/ProtectedRoute';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  const { pathname } = useLocation();
  const isAITutorPage = pathname === '/ai-assistant';

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col">
      <ScrollToTop />
      <Header />
      <div className={`flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex ${isAITutorPage ? '' : 'gap-8'} pt-10`}>
        {!isAITutorPage && <Sidebar />}
        <main className="flex-1 min-w-0 pb-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/khai-niem" element={<KhaiNiemPage />} />
            <Route path="/nguyen-tac" element={<ProtectedRoute><NguyenTacPage /></ProtectedRoute>} />
            <Route path="/bien-phap" element={<ProtectedRoute><BienPhapPage /></ProtectedRoute>} />
            <Route path="/ai-assistant" element={<ProtectedRoute><AITutorPage /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
      <Footer />
      {!isAITutorPage && <AIAssistant />}
    </div>
  );
}

export default App;
