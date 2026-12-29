import { ArrowRight, BookOpen, BookOpenText, CheckCircle2, Search, UserCheck } from 'lucide-react';
import { CATEGORY_TABS, TEACHER_INFO } from '../data/chapters';
import { ChapterCategory, ChapterLongQuestions, ChapterTest, ExamAttempt } from '../types/exam';
import { filterChapters, getExamDurationMinutes } from '../utils/examLogic';

interface HomeViewProps {
  chapters: ChapterTest[];
  longQuestionSets: ChapterLongQuestions[];
  attempts: ExamAttempt[];
  activeCategory: ChapterCategory | 'all';
  searchQuery: string;
  onCategoryChange: (category: ChapterCategory | 'all') => void;
  onSearchChange: (query: string) => void;
  onSelectChapter: (chapter: ChapterTest) => void;
  onOpenHistory: () => void;
  onOpenLongQuestions: (chapterId?: string) => void;
}

export function HomeView({
  chapters,
  longQuestionSets,
  attempts,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectChapter,
  onOpenHistory,
  onOpenLongQuestions,
}: HomeViewProps) {
  const filteredChapters = filterChapters(chapters, activeCategory, searchQuery);
  const totalQuestions = chapters.reduce((sum, ch) => sum + ch.questions.length, 0);
  const longCountByChapter = new Map(
    longQuestionSets.map((set) => [set.chapterId, set.questions.length])
  );
  const totalLongQuestions = longQuestionSets.reduce((sum, set) => sum + set.questions.length, 0);

  // Best percentage per chapter from saved attempts
  const bestByChapter = new Map<string, ExamAttempt>();
  for (const attempt of attempts) {
    const prev = bestByChapter.get(attempt.chapterId);
    if (!prev || attempt.percentage > prev.percentage) {
      bestByChapter.set(attempt.chapterId, attempt);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      {/* Editorial Academic Hero */}
      <section className="border-b border-slate-200 pb-8 sm:pb-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-900">
              {TEACHER_INFO.course} · {TEACHER_INFO.sourceBook}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12]">
              Full Chapter MCQ Tests for Class 10 English
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Practice every Prose, Poetry, Non-Detailed Story, Grammar chapter, and Model Set
              with 4-option multiple-choice questions, instant scoring, and complete right-answer
              review.
            </p>

            {/* Key Stats Strip — unboxed tabular metadata */}
            <dl className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200 pt-5 text-sm">
              <div>
                <dt className="text-slate-500">Chapter & Model Tests</dt>
                <dd className="tabular-nums mt-0.5 text-xl font-semibold text-slate-950">
                  {chapters.length}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Verified MCQs</dt>
                <dd className="tabular-nums mt-0.5 text-xl font-semibold text-slate-950">
                  {totalQuestions}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Format</dt>
                <dd className="mt-0.5 text-xl font-semibold text-slate-950">
                  4 Options · Answer Key
                </dd>
              </div>
              {attempts.length > 0 && (
                <div>
                  <dt className="text-slate-500">Completed by You</dt>
                  <dd className="mt-0.5">
                    <button
                      type="button"
                      onClick={onOpenHistory}
                      className="tabular-nums text-xl font-semibold text-blue-900 underline decoration-blue-300 underline-offset-4 hover:text-blue-700"
                    >
                      {bestByChapter.size} / {chapters.length}
                    </button>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Creator & Teacher Attribution Card */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-950 font-display text-base font-semibold text-white">
                  RB
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                    {TEACHER_INFO.role}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-slate-950">
                    {TEACHER_INFO.name}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Curated chapter-wise objective assessments designed for Class 10 board exam
                    readiness.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                <UserCheck className="h-4 w-4 text-blue-900" aria-hidden="true" />
                <span>Enter Name, School & Roll No. before each test</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Search Controls */}
      <section aria-label="Chapter directory" className="pt-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filter tests by syllabus section"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              const count =
                tab.id === 'all'
                  ? chapters.length
                  : chapters.filter((c) => c.category === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}{' '}
                  <span
                    className={`tabular-nums ml-1 text-xs ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Chapter Search Input */}
          <div className="relative w-full md:w-72">
            <label htmlFor="chapter-search" className="sr-only">
              Search chapters
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="chapter-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search chapter or topic..."
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            />
          </div>
        </div>

        {/* Prose & Poetry-only 5-Mark Long Questions Callout */}
        {activeCategory === 'prose-poetry' && (
          <div
            data-testid="prose-poetry-long-banner"
            className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-blue-200/80 bg-blue-50/60 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-900">
                Prose & Poetry Study Section
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-slate-950 sm:text-xl">
                5-Mark Long Questions & Model Answers
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Review <span className="tabular-nums font-semibold text-slate-900">{totalLongQuestions}</span>{' '}
                exam-ready 5-mark Q&As covering all{' '}
                <span className="tabular-nums font-semibold text-slate-900">{longQuestionSets.length}</span>{' '}
                Prose & Poetry chapters.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLongQuestions()}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <BookOpenText className="h-4 w-4" aria-hidden="true" />
              <span>View 5-Mark Q&As</span>
            </button>
          </div>
        )}

        {/* Results Count Line */}
        <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
          <p>
            Showing <span className="tabular-nums font-semibold text-slate-900">{filteredChapters.length}</span>{' '}
            {filteredChapters.length === 1 ? 'chapter test' : 'chapter tests'}
            {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
          </p>
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="font-medium text-blue-900 hover:underline"
            >
              Clear search
            </button>
          )}
        </div>

        {/* Chapter Cards Grid */}
        {filteredChapters.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
              No matching chapters found
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search or switching to All Chapters.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('all');
              }}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Show All Chapters
            </button>
          </div>
        ) : (
          <div
            data-testid="chapter-grid"
            className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredChapters.map((chapter) => {
              const bestAttempt = bestByChapter.get(chapter.id);
              const longQuestionCount =
                chapter.category === 'prose-poetry'
                  ? longCountByChapter.get(chapter.id) ?? 0
                  : 0;

              return (
                <article
                  key={chapter.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                >
                  <div>
                    {/* Zero-pill inline metadata */}
                    <p className="text-xs font-medium text-slate-500">
                      <span className="font-semibold text-blue-900">{chapter.categoryLabel}</span>
                      {' · '}
                      <span className="tabular-nums">
                        {chapter.category === 'model-sets'
                          ? `Set ${chapter.number}`
                          : `Ch. ${chapter.number}`}
                      </span>
                    </p>

                    <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-950">
                      {chapter.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{chapter.subtitle}</p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="tabular-nums">
                        {chapter.questions.length} Questions · {getExamDurationMinutes(chapter.questions.length)} min
                      </span>

                      {bestAttempt && (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="tabular-nums">Best {bestAttempt.percentage}%</span>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectChapter(chapter)}
                      aria-label={`Take test for ${chapter.title}`}
                      className="mt-3.5 inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-blue-900 hover:bg-blue-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                    >
                      <span>{bestAttempt ? 'Retake Chapter Test' : 'Take Chapter Test'}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    {longQuestionCount > 0 && (
                      <button
                        type="button"
                        onClick={() => onOpenLongQuestions(chapter.id)}
                        aria-label={`View 5-mark long questions and answers for ${chapter.title}`}
                        className="mt-2 inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-blue-900 transition-colors hover:border-blue-300 hover:bg-blue-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        <span className="inline-flex items-center gap-2">
                          <BookOpenText className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>5-Mark Long Q&A</span>
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-slate-500">
                          {longQuestionCount} Q&As
                        </span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
