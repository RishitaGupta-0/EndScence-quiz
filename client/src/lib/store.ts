import { create } from 'zustand';
import { Question, Answer, QuizResult } from './quiz-data';

interface QuizState {
  questions: Question[];
  answers: Answer[];
  result: QuizResult | null;
  setQuestions: (q: Question[]) => void;
  addAnswer: (a: Answer) => void;
  setResult: (r: QuizResult) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  questions: [],
  answers: [],
  result: null,
  setQuestions: (questions) => set({ questions }),
  addAnswer: (answer) => set((state) => ({ answers: [...state.answers, answer] })),
  setResult: (result) => set({ result }),
  reset: () => set({ questions: [], answers: [], result: null })
}));
