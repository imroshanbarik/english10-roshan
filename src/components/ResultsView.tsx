import {
  ArrowLeft,
  CheckCircle2,
  History,
  MinusCircle,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { TEACHER_INFO } from '../data/chapters';
import { AnswerStatus, ChapterTest, ExamAttempt } from '../types/exam';
import { evaluateExam, formatDuration, OPTION_LETTERS } from '../utils/examLogic';

interface ResultsViewProps {
  chapter: ChapterTest;
  attempt: ExamAttempt;
  onRetake: () => void;
  onBackHome: () => void;
  onOpenHistory: () => void;
}

type ReviewFilter = 'all' | AnswerStatus;

export function ResultsView({
  chapter,
  attempt,
  onRetake,
  onBackHome,
  onOpenHistory,
}: ResultsViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const evaluation = evaluateExam(chapter.questions, attempt.answers);

  const filteredResults = evaluation.results.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(attempt.completedAt));

  const filterButtons: { id: ReviewFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Questions', count: evaluation.totalQuestions },
    { id: 'incorrect', label: 'Incorrect Only', count: evaluation.incorrectCount },
    { id: 'correct', label: 'Correct Only', count: evaluation.correctCount },
    { id: 'unanswered', label: 'Unanswered', count: evaluation.unansweredCount },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-9">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Choose Another Chapter</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>My Scores</span>
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Retake Test</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save Report Card</span>
          </button>
        </div>
      </div>

      {/* Report Card Scorecard */}
      <section
        aria-label="Test Report Card"
        className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-900">
              {TEACHER_INFO.sourceBook} · Chapter Test Report Card
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-semibold text-slate-950 sm:text-3xl">
              {chapter.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {chapter.categoryLabel} ·{' '}
              {chapter.category === 'model-sets'
                ? `Set ${chapter.number}`
                : `Chapter ${chapter.number}`}{' '}
              · {chapter.subtitle}
            </p>
          </div>

          <div className="shrink-0 text-left sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              {TEACHER_INFO.role}
            </p>
            <p className="mt-0.5 font-display text-lg font-semibold text-slate-950">
              {TEACHER_INFO.name}
            </p>
            <p className="mt-1 text-xs text-slate-500">{formattedDate}</p>
          </div>
        </div>

        {/* Student Details Strip */}
        <dl className="mt-6 grid gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Student Name
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-950">
              {attempt.student.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              School Name
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-950">
              {attempt.student.schoolName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Roll No.
            </dt>
            <dd className="tabular-nums mt-1 text-sm font-semibold text-slate-950">
              {attempt.student.rollNo}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Time Taken
            </dt>
            <dd className="tabular-nums mt-1 font-mono text-sm font-semibold text-slate-950">
              {formatDuration(attempt.durationSeconds)}
            </dd>
          </div>
        </dl>

        {/* Score Overview Metrics */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 sm:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-900">
              Final Score
            </p>
            <div className="mt-1.5 flex items-baseline gap-3">
              <span className="tabular-nums font-display text-4xl font-semibold text-slate-950">
                {evaluation.correctCount} / {evaluation.totalQuestions}
              </span>
              <span className="tabular-nums text-xl font-semibold text-blue-900">
                {evaluation.percentage}%
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-slate-700">
              Grade <span className="font-bold text-slate-950">{evaluation.grade}</span> ·{' '}
              {evaluation.remark}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Correct</span>
            </p>
            <p className="tabular-nums mt-2 text-2xl font-semibold text-slate-950">
              {evaluation.correctCount}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-700">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              <span>Incorrect</span>
            </p>
            <p className="tabular-nums mt-2 text-2xl font-semibold text-slate-950">
              {evaluation.incorrectCount}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <MinusCircle className="h-4 w-4" aria-hidden="true" />
              <span>Unanswered</span>
            </p>
            <p className="tabular-nums mt-2 text-2xl font-semibold text-slate-950">
              {evaluation.unansweredCount}
            </p>
          </div>
        </div>
      </section>

      {/* Complete Answer Key Review */}
      <section aria-label="Answer key review" className="mt-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Complete Answer Key
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Compare your selected option against the verified right answer for every question.
            </p>
          </div>

          {/* Filter Tabs (Hidden in Print) */}
          <div
            role="tablist"
            aria-label="Filter answer key"
            className="no-print flex shrink-0 flex-wrap gap-1.5 lg:flex-nowrap"
          >
            {filterButtons.map((btn) => {
              const isSelected = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(btn.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {btn.label}{' '}
                  <span
                    className={`tabular-nums ml-1 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {btn.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredResults.length === 0 ? (
          <div className="mt-5 rounded-xl border border-slate-200 bg-white px-6 py-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              No questions fall under this filter.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {filteredResults.map((item) => {
              const rightLetter = OPTION_LETTERS[item.correctIndex];
              const rightText = item.question.options[item.correctIndex];

              return (
                <article
                  key={item.question.id}
                  className="print-break-avoid rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-nums text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Question {item.questionNumber}
                    </span>

                    {item.status === 'correct' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Correct</span>
                      </span>
                    )}
                    {item.status === 'incorrect' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Incorrect</span>
                      </span>
                    )}
                    {item.status === 'unanswered' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <MinusCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Unanswered</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-sans text-base font-semibold leading-relaxed text-slate-950 sm:text-lg">
                    {item.question.prompt}
                  </h3>

                  {/* All 4 Options with Dual-Coded Right Answer & Student Selection Markers */}
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.question.options.map((optionText, idx) => {
                      const isRight = idx === item.correctIndex;
                      const isPicked = idx === item.selectedIndex;
                      const letter = OPTION_LETTERS[idx];

                      let cardStyle = 'border-slate-200 bg-slate-50/50 text-slate-700';
                      if (isRight) {
                        cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                      } else if (isPicked && !isRight) {
                        cardStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                      }

                      return (
                        <li
                          key={letter}
                          className={`flex items-start justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${cardStyle}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-bold">{letter}.</span>
                            <span className="font-medium leading-snug">{optionText}</span>
                          </div>

                          <div className="shrink-0 text-right text-xs font-semibold">
                            {isRight && (
                              <span className="inline-flex items-center gap-1 text-emerald-800">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Right Answer
                              </span>
                            )}
                            {isPicked && !isRight && (
                              <span className="inline-flex items-center gap-1 text-rose-800">
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                Your Answer
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Concise Summary Line */}
                  <p className="mt-3.5 border-t border-slate-100 pt-3 text-xs text-slate-600 sm:text-sm">
                    <span className="font-semibold text-emerald-800">
                      Right Answer: ({rightLetter}) {rightText}
                    </span>
                    {item.selectedIndex !== null && item.selectedIndex !== item.correctIndex && (
                      <span className="ml-3 text-rose-800">
                        · Your Selection: ({OPTION_LETTERS[item.selectedIndex]}){' '}
                        {item.question.options[item.selectedIndex]}
                      </span>
                    )}
                    {item.selectedIndex === null && (
                      <span className="ml-3 text-slate-500">· Not attempted</span>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
