import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    detectSessionInUrl: true,
    persistSession: true,
  },
});

export interface ChatHistoryMessage {
  id: string;
  session_id?: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  section: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string | null;
  display_order: number;
}

export interface QuizAttempt {
  id: string;
  student_name: string | null;
  section: string;
  score: number;
  total: number;
  answers: number[];
  created_at: string;
}

export interface StudentQuestion {
  id: string;
  student_name: string | null;
  question: string;
  section: string | null;
  answered: boolean;
  answer: string | null;
  created_at: string;
  answered_at: string | null;
}
