import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, type ChatHistoryMessage } from '@/lib/supabase';
import { generateAnswer } from '@/lib/aiTutor';
import { renderMarkdownHtml } from '@/lib/renderMarkdown';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const suggestions = [
  'Nông nghiệp sạch là gì?',
  'Cây thiếu đạm có triệu chứng gì?',
  'Khi nào cần bổ sung phân lân và kali?',
  'Biện pháp tưới nhỏ giọt là gì?',
  'pH đất có vai trò gì?',
  'Giải thích vai trò của N, P, K trong cây trồng?',
];

export default function AIAssistant() {
  const { user, openAuthModal } = useAuth();
  const [open, setOpen] = useState(false);
  const sessionIdRef = useRef(crypto.randomUUID());
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Xin chào! Em là Trợ lý Nông nghiệp Xanh, hỗ trợ học tập bài 1: Nông nghiệp sạch & Dinh dưỡng khoáng. Em có thể giải thích khái niệm, triệu chứng thiếu khoáng, pH đất, bón phân và các biện pháp canh tác. Bạn muốn hỏi gì?' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    if (!user) {
      setMessages([{ role: 'assistant', text: 'Xin chào! Em là Trợ lý Nông nghiệp Xanh, hỗ trợ học tập bài 1: Nông nghiệp sạch & Dinh dưỡng khoáng. Em có thể giải thích khái niệm, triệu chứng thiếu khoáng, pH đất, bón phân và các biện pháp canh tác. Bạn muốn hỏi gì?' }]);
      setHistoryError(null);
      setHistoryLoading(false);
      return () => { active = false; };
    }

    setHistoryLoading(true);
    setHistoryError(null);
    void supabase
      .from('chat_history')
      .select('id, role, content, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setHistoryError(`Không thể tải lịch sử trò chuyện: ${error.message}`);
        } else {
          const history = (data ?? []) as ChatHistoryMessage[];
          setMessages([
            { role: 'assistant', text: 'Xin chào! Em là Trợ lý Nông nghiệp Xanh, hỗ trợ học tập bài 1: Nông nghiệp sạch & Dinh dưỡng khoáng. Em có thể giải thích khái niệm, triệu chứng thiếu khoáng, pH đất, bón phân và các biện pháp canh tác. Bạn muốn hỏi gì?' },
            ...history.map(({ role, content }) => ({ role, text: content })),
          ]);
        }
        setHistoryLoading(false);
      });

    return () => { active = false; };
  }, [user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const saveMessage = async (role: Message['role'], content: string) => {
    const { error } = await supabase.from('chat_history').insert({
      role,
      content,
      session_id: sessionIdRef.current,
    });
    if (error) {
      setHistoryError(`Không thể lưu lịch sử trò chuyện: ${error.message}`);
    }
  };

  const handleSend = (text?: string) => {
    if (!user) {
      openAuthModal();
      return;
    }
    const question = (text ?? input).trim();
    if (!question) return;
    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    void saveMessage('user', question);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const answer = generateAnswer(question);
      setMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
      void saveMessage('assistant', answer);
      setTyping(false);
    }, 600 + Math.random() * 500);
  };

  return (
    <>
      <button
        onClick={() => {
          if (!user) {
            openAuthModal();
            return;
          }
          setOpen((v) => !v);
        }}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-700 to-teal-800 text-white shadow-xl shadow-emerald-300/50 flex items-center justify-center transition-all duration-300 hover:scale-110 animate-pulse-ring ${
          open ? 'opacity-0 pointer-events-none scale-0' : 'opacity-100'
        }`}
        aria-label="Mở trợ lý AI"
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      <div
        className={`fixed bottom-6 right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[600px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          open ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">Trợ lý Nông nghiệp Xanh</p>
              <p className="text-xs text-emerald-100 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse" /> Powered by Gemini API
              </p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/15 transition-colors" aria-label="Đóng">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
          {historyLoading && <p className="text-center text-xs text-slate-500">Đang tải lịch sử trò chuyện...</p>}
          {historyError && <p role="alert" className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">{historyError}</p>}
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-emerald-700" />
                </div>
              )}
              <div
                className={`min-w-0 max-w-[78%] break-words px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'chat-user-bubble rounded-br-sm whitespace-pre-wrap shadow-sm'
                    : 'chat-assistant-bubble border border-slate-200 rounded-bl-sm shadow-sm [&_p+p]:mt-2 [&_ul]:my-2 [&_ol]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto'
                }`}
              >
                {msg.role === 'assistant'
                  ? <div dangerouslySetInnerHTML={{ __html: renderMarkdownHtml(msg.text) }} />
                  : msg.text}
              </div>
              {msg.role === 'user' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center">
                  <User className="w-4 h-4 text-slate-500" />
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="flex gap-2 justify-start">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
                <Bot className="w-4 h-4 text-emerald-700" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {messages.length <= 1 && (
          <div className="px-4 pb-2 flex flex-wrap gap-2 bg-slate-50">
            {suggestions.slice(0, 4).map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="text-xs px-3 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="px-3 py-3 border-t border-slate-200 bg-white">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Nhập câu hỏi về bài học..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
            <button
              onClick={() => handleSend()}
              className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-700 text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md shadow-emerald-200"
              aria-label="Gửi"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
