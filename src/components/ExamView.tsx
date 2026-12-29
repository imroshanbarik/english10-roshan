import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Flag,
  LogOut,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TEACHER_INFO } from '../data/chapters';
import { ChapterTest, StudentInfo } from '../types/exam';
import { formatDuration, getExamDurationSeconds, OPTION_LETTERS } from '../utils/examLogic';

interface ExamViewProps {
  chapter: ChapterTest;
  student: StudentInfo;
  onFinishExam: (answers: Record<string, number>, durationSeconds: number) => void;
  onExitExam: () => void;
}

export function ExamView({
  chapter,
  student,
  onFinishExam,
  onExitExam,
}: ExamViewProps) {
  const questions = chapter.questions;
  const totalDurationSeconds = getExamDurationSeconds(questions.length);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(totalDurationSeconds);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const answersRef = useRef(answers);
  const onFinishRef = useRef(onFinishExam);
  const autoSubmittedRef = useRef(false);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    onFinishRef.current = onFinishExam;
  }, [onFinishExam]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const elapsedSeconds = Math.max(0, totalDurationSeconds - remainingSeconds);
  const isCriticalTime = remainingSeconds <= 30;
  const isLowTime = remainingSeconds <= 120;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            window.setTimeout(() => {
              onFinishRef.current(answersRef.current, totalDurationSeconds);
            }, 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [totalDurationSeconds]);

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleToggleFlag = () => {
    setFlaggedIds((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleClearSelection = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const isFlagged = Boolean(flaggedIds[currentQuestion.id]);
  const selectedOption =
    typeof answers[currentQuestion.id] === 'number'
      ? answers[currentQuestion.id]
      : null;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 sm:pt-7">
      {/* Compact Exam Meta Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">
              {chapter.categoryLabel} ·{' '}
              {chapter.category === 'model-sets'
                ? `Set ${chapter.number}`
                : `Chapter ${chapter.number}`}{' '}
              · {TEACHER_INFO.role}:{' '}
              <span className="font-semibold text-slate-700">{TEACHER_INFO.name}</span>
            </p>
            <h1 className="mt-0.5 truncate font-display text-lg font-semibold text-slate-950 sm:text-xl">
              {chapter.title}
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              Student: <span className="font-semibold text-slate-900">{student.name}</span>
              {' · '}
              Roll No.: <span className="tabular-nums font-semibold text-slate-900">{student.rollNo}</span>
              {' · '}
              <span>{student.schoolName}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
            <div
              aria-label="Remaining exam time"
              title={`Total time: ${questions.length} minutes (1 min per MCQ)`}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold transition-colors ${
                isCriticalTime
                  ? 'border-rose-300 bg-rose-50 text-rose-800'
                  : isLowTime
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
              }`}
            >
              <Clock
                className={`h-4 w-4 ${
                  isCriticalTime
                    ? 'text-rose-700'
                    : isLowTime
                      ? 'text-amber-700'
                      : 'text-blue-900'
                }`}
                aria-hidden="true"
              />
              <span data-testid="exam-timer" className="tabular-nums font-mono">
                {formatDuration(remainingSeconds)}
              </span>
              <span className="sr-only">remaining</span>
            </div>

            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Exit</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-900 px-4 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Test</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span className="tabular-nums">
              Progress · {progressPercent}%
            </span>
            <span className="tabular-nums">
              Answered {answeredCount} / {questions.length}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-900 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Mobile Collapsible Question Navigator */}
      <div className="mt-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePaletteOpen((prev) => !prev)}
          aria-expanded={mobilePaletteOpen}
          className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
        >
          <span>
            Question Navigator ({answeredCount}/{questions.length} answered)
          </span>
          {mobilePaletteOpen ? (
            <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
          )}
        </button>

        {mobilePaletteOpen && (
          <div className="mt-2 rounded-xl border border-slate-200 bg-white p-4">
            <QuestionPaletteGrid
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              flaggedIds={flaggedIds}
              onJump={(idx) => {
                setCurrentIndex(idx);
                setMobilePaletteOpen(false);
              }}
            />
          </div>
        )}
      </div>

      {/* Main Split Workspace: Question Area + Desktop Navigator */}
      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* Question Card */}
        <section
          aria-label="Current question"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <span className="tabular-nums text-sm font-semibold text-blue-900">
              Question {currentIndex + 1} of {questions.length}
            </span>

            <div className="flex items-center gap-2">
              {selectedOption !== null && (
                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="min-h-[36px] rounded-lg px-2.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  Clear choice
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleFlag}
                aria-pressed={isFlagged}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  isFlagged
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'Flagged' : 'Flag for Review'}</span>
              </button>
            </div>
          </div>

          <h2 className="mt-5 font-sans text-lg font-semibold leading-relaxed text-slate-950 sm:text-xl">
            {currentQuestion.prompt}
          </h2>

          {/* 4 Option Buttons */}
          <div
            role="group"
            aria-label={`Answer options for question ${currentIndex + 1}`}
            className="mt-6 space-y-3"
          >
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = selectedOption === idx;
              const letter = OPTION_LETTERS[idx];

              return (
                <button
                  key={letter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex min-h-[54px] w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    isSelected
                      ? 'border-blue-900 bg-blue-50/70 text-slate-950 ring-1 ring-blue-900'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                      isSelected
                        ? 'bg-blue-900 text-white'
                        : 'border border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm font-medium leading-relaxed sm:text-base">
                    {optionText}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Question Footer Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <span>Next Question</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Review & Submit Test</span>
              </button>
            )}
          </div>
        </section>

        {/* Desktop Question Navigator Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-950">
                Question Palette
              </h2>
              <span className="tabular-nums text-xs font-medium text-slate-500">
                {answeredCount}/{questions.length} done
              </span>
            </div>

            <div className="mt-4">
              <QuestionPaletteGrid
                questions={questions}
                currentIndex={currentIndex}
                answers={answers}
                flaggedIds={flaggedIds}
                onJump={setCurrentIndex}
              />
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit & View Results</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Dialog */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2
              id="submit-dialog-title"
              className="font-display text-xl font-semibold text-slate-950"
            >
              Submit Chapter Test?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              You have answered{' '}
              <span className="tabular-nums font-semibold text-slate-950">
                {answeredCount} of {questions.length}
              </span>{' '}
              questions.
              {unansweredCount > 0 && (
                <>
                  {' '}
                  <span className="tabular-nums font-semibold text-amber-800">
                    {unansweredCount} {unansweredCount === 1 ? 'question is' : 'questions are'} still
                    unanswered.
                  </span>
                </>
              )}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Once submitted, your score and the complete Answer Key with right answers will be
              shown immediately.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="min-h-[44px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue Test
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitModal(false);
                  onFinishExam(answers, elapsedSeconds);
                }}
                className="min-h-[44px] rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Dialog */}
      {showExitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2
              id="exit-dialog-title"
              className="font-display text-xl font-semibold text-slate-950"
            >
              Leave Current Test?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Your answers for <span className="font-semibold text-slate-900">{chapter.title}</span>{' '}
              will not be saved if you exit before submitting.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="min-h-[44px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Stay in Test
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitModal(false);
                  onExitExam();
                }}
                className="min-h-[44px] rounded-lg bg-rose-700 px-5 py-2 text-sm font-semibold text-white hover:bg-rose-800"
              >
                Exit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

interface QuestionPaletteGridProps {
  questions: ChapterTest['questions'];
  currentIndex: number;
  answers: Record<string, number>;
  flaggedIds: Record<string, boolean>;
  onJump: (index: number) => void;
}

function QuestionPaletteGrid({
  questions,
  currentIndex,
  answers,
  flaggedIds,
  onJump,
}: QuestionPaletteGridProps) {
  return (
    <div>
      <div className="grid grid-cols-5 gap-2">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = typeof answers[q.id] === 'number';
          const isFlagged = Boolean(flaggedIds[q.id]);

          let styleClass =
            'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50';
          if (isCurrent) {
            styleClass = 'border-blue-900 bg-blue-900 text-white';
          } else if (isFlagged) {
            styleClass = 'border-amber-400 bg-amber-50 text-amber-950';
          } else if (isAnswered) {
            styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-900';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJump(idx)}
              aria-label={`Jump to question ${idx + 1}${
                isAnswered ? ', answered' : ', unanswered'
              }${isFlagged ? ', flagged' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`tabular-nums flex h-10 w-full items-center justify-center rounded-lg border text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${styleClass}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Clear Legend */}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-blue-900" aria-hidden="true" />
          Current
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-emerald-400 bg-emerald-100" aria-hidden="true" />
          Answered
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-amber-400 bg-amber-100" aria-hidden="true" />
          Flagged
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-white" aria-hidden="true" />
          Unanswered
        </span>
      </div>
    </div>
  );
}
