import { useState } from 'react';
import { ExamView } from './components/ExamView';
import { AppView, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LongQuestionsView } from './components/LongQuestionsView';
import { ResultsView } from './components/ResultsView';
import { ScoreHistoryView } from './components/ScoreHistoryView';
import { StudentRegistrationView } from './components/StudentRegistrationView';
import { ALL_CHAPTERS, TEACHER_INFO } from './data/chapters';
import { PROSE_POETRY_LONG_QUESTIONS } from './data/longQuestions';
import { ChapterCategory, ChapterTest, ExamAttempt, StudentInfo } from './types/exam';
import { evaluateExam } from './utils/examLogic';
import {
  clearAttempts,
  loadAttempts,
  loadSavedStudent,
  saveAttempt,
  saveStudent,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeCategory, setActiveCategory] = useState<ChapterCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<ChapterTest>(ALL_CHAPTERS[0]);
  const [selectedLongChapterId, setSelectedLongChapterId] = useState<string | undefined>(undefined);
  const [student, setStudent] = useState<StudentInfo>(() => loadSavedStudent());
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => loadAttempts());
  const [activeAttempt, setActiveAttempt] = useState<ExamAttempt | null>(null);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleGoHome = (category?: ChapterCategory | 'all') => {
    if (category) {
      setActiveCategory(category);
    }
    setView('home');
    scrollTop();
  };

  const handleSelectChapter = (chapter: ChapterTest) => {
    setSelectedChapter(chapter);
    setView('register');
    scrollTop();
  };

  const handleStartQuickTest = () => {
    setView('register');
    scrollTop();
  };

  const handleStartExam = (validatedStudent: StudentInfo, chapter: ChapterTest) => {
    setStudent(validatedStudent);
    saveStudent(validatedStudent);
    setSelectedChapter(chapter);
    setView('exam');
    scrollTop();
  };

  const handleFinishExam = (answers: Record<string, number>, durationSeconds: number) => {
    const summary = evaluateExam(selectedChapter.questions, answers);
    const attempt: ExamAttempt = {
      id: `${selectedChapter.id}-${Date.now()}`,
      chapterId: selectedChapter.id,
      chapterTitle: selectedChapter.title,
      categoryLabel: selectedChapter.categoryLabel,
      student,
      score: summary.correctCount,
      totalQuestions: summary.totalQuestions,
      percentage: summary.percentage,
      grade: summary.grade,
      durationSeconds,
      completedAt: new Date().toISOString(),
      answers,
    };

    const updated = saveAttempt(attempt);
    setAttempts(updated);
    setActiveAttempt(attempt);
    setView('results');
    scrollTop();
  };

  const handleReviewAttempt = (attempt: ExamAttempt) => {
    const chapter = ALL_CHAPTERS.find((c) => c.id === attempt.chapterId);
    if (!chapter) return;
    setSelectedChapter(chapter);
    setActiveAttempt(attempt);
    setView('results');
    scrollTop();
  };

  const handleClearHistory = () => {
    clearAttempts();
    setAttempts([]);
  };

  const handleOpenHistory = () => {
    setView('history');
    scrollTop();
  };

  const handleOpenLongQuestions = (chapterId?: string) => {
    setSelectedLongChapterId(chapterId);
    setView('long-answers');
    scrollTop();
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        currentView={view}
        activeCategory={activeCategory}
        attemptCount={attempts.length}
        onGoHome={handleGoHome}
        onStartQuickTest={handleStartQuickTest}
        onOpenHistory={handleOpenHistory}
        onOpenLongQuestions={() => handleOpenLongQuestions()}
      />

      <div className="flex-1">
        {view === 'home' && (
          <HomeView
            chapters={ALL_CHAPTERS}
            longQuestionSets={PROSE_POETRY_LONG_QUESTIONS}
            attempts={attempts}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onCategoryChange={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSelectChapter={handleSelectChapter}
            onOpenHistory={handleOpenHistory}
            onOpenLongQuestions={handleOpenLongQuestions}
          />
        )}

        {view === 'long-answers' && (
          <LongQuestionsView
            chapters={ALL_CHAPTERS}
            longQuestionSets={PROSE_POETRY_LONG_QUESTIONS}
            initialChapterId={selectedLongChapterId}
            onSelectChapterTest={handleSelectChapter}
            onBackHome={() => handleGoHome('prose-poetry')}
          />
        )}

        {view === 'register' && (
          <StudentRegistrationView
            chapters={ALL_CHAPTERS}
            selectedChapter={selectedChapter}
            initialStudent={student}
            onChangeChapter={setSelectedChapter}
            onStartExam={handleStartExam}
            onBack={() => handleGoHome()}
          />
        )}

        {view === 'exam' && (
          <ExamView
            key={selectedChapter.id}
            chapter={selectedChapter}
            student={student}
            onFinishExam={handleFinishExam}
            onExitExam={() => handleGoHome()}
          />
        )}

        {view === 'results' && activeAttempt && (
          <ResultsView
            chapter={selectedChapter}
            attempt={activeAttempt}
            onRetake={() => {
              setView('register');
              scrollTop();
            }}
            onBackHome={() => handleGoHome()}
            onOpenHistory={handleOpenHistory}
          />
        )}

        {view === 'history' && (
          <ScoreHistoryView
            attempts={attempts}
            onReviewAttempt={handleReviewAttempt}
            onClearHistory={handleClearHistory}
            onBackHome={() => handleGoHome()}
          />
        )}
      </div>

      {/* Footer with Creator & Teacher Attribution */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <span className="font-display font-semibold text-slate-900">Class 10 English Chapter Tests</span>
            {' · '}
            <span>{TEACHER_INFO.course}</span>
          </div>
          <div>
            <span>{TEACHER_INFO.role}: </span>
            <span className="font-semibold text-slate-950">{TEACHER_INFO.name}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
