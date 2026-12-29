import { useState, useEffect, useCallback } from 'react';
import { supabase, type QuizQuestion } from '@/lib/supabase';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

interface QuizProps {
  section: string;
}

export default function Quiz({ section }: QuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .eq('section', section)
      .order('display_order', { ascending: true });

    if (error) {
      setLoading(false);
      return;
    }

    const typed = (data || []).map((q) => ({
      ...q,
      options: Array.isArray(q.options) ? q.options : JSON.parse(q.options),
    })) as QuizQuestion[];

    setQuestions(typed);
    setSelectedAnswers(new Array(typed.length).fill(null));
    setCurrentIndex(0);
    setShowResult(false);
    setScore(0);
    setLoading(false);
  }, [section]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const handleSelect = (answerIndex: number) => {
    if (showResult) return;
    const updated = [...selectedAnswers];
    updated[currentIndex] = answerIndex;
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      const finalScore = selectedAnswers.reduce<number>((acc, ans, i) => {
        return ans === questions[i].correct_index ? acc + 1 : acc;
      }, 0);
      setScore(finalScore);
      setShowResult(true);

      supabase.from('quiz_attempts').insert({
        section,
        score: finalScore,
        total: questions.length,
        answers: selectedAnswers,
      }).then(() => {});
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleRestart = () => {
    loadQuestions();
  };

  if (loading) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100/80 text-center">
        <p className="text-slate-600">Đang tải câu hỏi...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return null;
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100/80">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 mb-4">
            <Trophy className="w-8 h-8 text-emerald-700" />
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">Kết quả quiz</h3>
          <p className="mt-2 text-lg text-slate-700">
            Bạn đúng <strong className="text-emerald-700">{score}/{questions.length}</strong> câu ({percentage}%)
          </p>
        </div>

        <div className="space-y-4 mb-6">
          {questions.map((q, i) => {
            const userAns = selectedAnswers[i];
            const isCorrect = userAns === q.correct_index;
            return (
              <div key={q.id} className={`p-4 rounded-xl border ${isCorrect ? 'border-emerald-200 bg-emerald-50/50' : 'border-red-200 bg-red-50/50'}`}>
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-semibold text-slate-900 text-sm mb-1">{q.question}</p>
                    {!isCorrect && (
                      <p className="text-sm text-slate-600">
                        Đáp án đúng: <strong>{q.options[q.correct_index]}</strong>
                      </p>
                    )}
                    {q.explanation && (
                      <p className="text-sm text-slate-500 mt-1 italic">{q.explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleRestart}
          className="w-full py-3 rounded-xl bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          Làm lại
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const selectedAnswer = selectedAnswers[currentIndex];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100/80">
      <div className="flex items-center justify-between mb-5">
        <span className="text-sm font-semibold text-emerald-700">
          Câu {currentIndex + 1}/{questions.length}
        </span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === currentIndex
                  ? 'bg-emerald-700'
                  : selectedAnswers[i] !== null
                  ? 'bg-emerald-300'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-5 leading-relaxed">{currentQ.question}</h3>

      <div className="space-y-3">
        {currentQ.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all duration-200 ${
              selectedAnswer === i
                ? 'border-emerald-600 bg-emerald-50 text-slate-900'
                : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50 text-slate-700'
            }`}
          >
            <span className="flex items-center gap-3">
              <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                selectedAnswer === i ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-[15px]">{opt}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ← Câu trước
        </button>
        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {currentIndex === questions.length - 1 ? 'Nộp bài' : 'Câu tiếp →'}
        </button>
      </div>
    </div>
  );
}
