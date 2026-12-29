export type ChapterCategory =
  | 'prose-poetry'
  | 'non-detailed'
  | 'grammar'
  | 'model-sets';

export interface Question {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation?: string;
}

export interface ChapterTest {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  category: ChapterCategory;
  categoryLabel: string;
  estimatedMinutes: number;
  questions: Question[];
}

export interface StudentInfo {
  name: string;
  schoolName: string;
  rollNo: string;
}

export interface StudentValidationErrors {
  name?: string;
  schoolName?: string;
  rollNo?: string;
}

export type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';

export interface QuestionResult {
  question: Question;
  questionNumber: number;
  selectedIndex: number | null;
  correctIndex: 0 | 1 | 2 | 3;
  status: AnswerStatus;
}

export interface EvaluationSummary {
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  percentage: number;
  grade: string;
  remark: string;
  results: QuestionResult[];
}

export interface ExamAttempt {
  id: string;
  chapterId: string;
  chapterTitle: string;
  categoryLabel: string;
  student: StudentInfo;
  score: number;
  totalQuestions: number;
  percentage: number;
  grade: string;
  durationSeconds: number;
  completedAt: string;
  answers: Record<string, number>;
}

export type ProsePoetryGenre = 'prose' | 'poetry';

export interface LongQuestion {
  id: string;
  question: string;
  answer: string[];
  marks: 5;
  keyPoints: string[];
}

export interface ChapterLongQuestions {
  chapterId: string;
  genre: ProsePoetryGenre;
  questions: LongQuestion[];
}

