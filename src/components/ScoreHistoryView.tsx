import { ArrowLeft, ArrowRight, ClipboardList, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { ExamAttempt } from '../types/exam';
import { formatDuration } from '../utils/examLogic';

interface ScoreHistoryViewProps {
  attempts: ExamAttempt[];
  onReviewAttempt: (attempt: ExamAttempt) => void;
  onClearHistory: () => void;
  onBackHome: () => void;
}

export function ScoreHistoryView({
  attempts,
  onReviewAttempt,
  onClearHistory,
  onBackHome,
}: ScoreHistoryViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const avgPercentage =
    attempts.length === 0
      ? 0
      : Math.round(
          attempts.reduce((sum, item) => sum + item.percentage, 0) / attempts.length
        );

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Chapters</span>
        </button>

        {attempts.length > 0 && !confirmClear && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* Inline Clear Confirmation Banner */}
      {confirmClear && (
        <div
          role="alertdialog"
          aria-labelledby="clear-history-heading"
          className="mt-4 flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 id="clear-history-heading" className="text-sm font-semibold text-rose-950">
              Clear all saved score history on this device?
            </h2>
            <p className="mt-0.5 text-xs text-rose-800">
              This removes your saved local results and cannot be undone.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmClear(false);
                onClearHistory();
              }}
              className="min-h-[38px] rounded-lg bg-rose-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-800"
            >
              Yes, Clear All
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-900">
          Student Progress
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-slate-950">
          My Score History
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          All completed chapter tests are saved automatically in your browser so you can revisit any
          report card and answer key.
        </p>

        {attempts.length > 0 && (
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div>
              <dt className="text-slate-500">Tests Completed</dt>
              <dd className="tabular-nums text-lg font-semibold text-slate-950">
                {attempts.length}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Average Score</dt>
              <dd className="tabular-nums text-lg font-semibold text-blue-900">
                {avgPercentage}%
              </dd>
            </div>
          </dl>
        )}
      </div>

      {attempts.length === 0 ? (
        <section className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <ClipboardList className="mx-auto h-9 w-9 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 font-display text-xl font-semibold text-slate-950">
            No chapter tests completed yet
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Choose any chapter from the syllabus, enter your student details, and complete a test to
            see your report card and score history here.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Browse Chapter Tests
          </button>
        </section>
      ) : (
        <section aria-label="Completed test attempts" className="mt-6 space-y-3">
          {attempts.map((attempt) => {
            const formattedDate = new Intl.DateTimeFormat('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short',
            }).format(new Date(attempt.completedAt));

            return (
              <article
                key={attempt.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    <span className="font-semibold text-blue-900">{attempt.categoryLabel}</span>
                    {' · '}
                    <span>{formattedDate}</span>
                    {' · '}
                    <span className="tabular-nums font-mono">
                      {formatDuration(attempt.durationSeconds)}
                    </span>
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-slate-950">
                    {attempt.chapterTitle}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    {attempt.student.name} · Roll No. {attempt.student.rollNo} ·{' '}
                    {attempt.student.schoolName}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:shrink-0 sm:border-t-0 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <p className="tabular-nums text-lg font-semibold text-slate-950">
                      {attempt.score} / {attempt.totalQuestions}{' '}
                      <span className="text-blue-900">({attempt.percentage}%)</span>
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      Grade {attempt.grade}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onReviewAttempt(attempt)}
                    aria-label={`Review answer key for ${attempt.chapterTitle}`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-blue-900 hover:bg-blue-900 hover:text-white"
                  >
                    <span>Answer Key</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
