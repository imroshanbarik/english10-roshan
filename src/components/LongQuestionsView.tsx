import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Printer,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TEACHER_INFO } from '../data/chapters';
import { ChapterLongQuestions, ChapterTest, ProsePoetryGenre } from '../types/exam';
import {
  buildLongQuestionEntries,
  filterLongQuestionEntries,
} from '../utils/examLogic';

interface LongQuestionsViewProps {
  chapters: ChapterTest[];
  longQuestionSets: ChapterLongQuestions[];
  initialChapterId?: string;
  onSelectChapterTest: (chapter: ChapterTest) => void;
  onBackHome: () => void;
}

const GENRE_TABS: { id: ProsePoetryGenre | 'all'; label: string }[] = [
  { id: 'all', label: 'All Prose & Poetry' },
  { id: 'prose', label: 'Prose' },
  { id: 'poetry', label: 'Poetry' },
];

export function LongQuestionsView({
  chapters,
  longQuestionSets,
  initialChapterId,
  onSelectChapterTest,
  onBackHome,
}: LongQuestionsViewProps) {
  const allEntries = useMemo(
    () => buildLongQuestionEntries(chapters, longQuestionSets),
    [chapters, longQuestionSets]
  );

  const [genreFilter, setGenreFilter] = useState<ProsePoetryGenre | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (initialChapterId && allEntries.some((e) => e.chapter.id === initialChapterId)) {
      return initialChapterId;
    }
    return allEntries[0]?.chapter.id ?? '';
  });
  const [hiddenAnswerIds, setHiddenAnswerIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialChapterId && allEntries.some((e) => e.chapter.id === initialChapterId)) {
      setGenreFilter('all');
      setSearchQuery('');
      setActiveChapterId(initialChapterId);
    }
  }, [initialChapterId, allEntries]);

  const filteredEntries = useMemo(
    () => filterLongQuestionEntries(allEntries, genreFilter, searchQuery),
    [allEntries, genreFilter, searchQuery]
  );

  const activeEntry = useMemo(() => {
    const match = filteredEntries.find((entry) => entry.chapter.id === activeChapterId);
    return match ?? filteredEntries[0] ?? null;
  }, [filteredEntries, activeChapterId]);

  const activeIndex = activeEntry
    ? filteredEntries.findIndex((entry) => entry.chapter.id === activeEntry.chapter.id)
    : -1;
  const previousEntry = activeIndex > 0 ? filteredEntries[activeIndex - 1] : null;
  const nextEntry =
    activeIndex >= 0 && activeIndex < filteredEntries.length - 1
      ? filteredEntries[activeIndex + 1]
      : null;

  const totalLongQuestions = allEntries.reduce(
    (sum, entry) => sum + entry.longSet.questions.length,
    0
  );

  const proseCount = allEntries.filter((e) => e.longSet.genre === 'prose').length;
  const poetryCount = allEntries.filter((e) => e.longSet.genre === 'poetry').length;

  const activeQuestions = activeEntry?.longSet.questions ?? [];
  const allVisible = activeQuestions.every((q) => !hiddenAnswerIds[q.id]);

  const toggleAnswer = (questionId: string) => {
    setHiddenAnswerIds((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const setAllAnswersForChapter = (visible: boolean) => {
    if (!activeEntry) return;
    setHiddenAnswerIds((prev) => {
      const next = { ...prev };
      for (const q of activeEntry.longSet.questions) {
        next[q.id] = !visible;
      }
      return next;
    });
  };

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setGenreFilter('all');
    setSearchQuery('');
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      {/* Top Return Navigation */}
      <button
        type="button"
        onClick={onBackHome}
        className="no-print inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Chapter Tests</span>
      </button>

      {/* Editorial Section Header */}
      <section className="mt-4 border-b border-slate-200 pb-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-900">
              {TEACHER_INFO.course} · Prose & Poetry Only
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              5-Mark Long Questions & Model Answers
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Exam-ready long answers curated by <span className="font-semibold text-slate-900">{TEACHER_INFO.name}</span>{' '}
              for all Prose and Poetry chapters. Non-Detailed stories and Grammar are excluded from
              this section.
            </p>
          </div>

          <dl className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-4 text-sm lg:border-t-0 lg:pt-0">
            <div>
              <dt className="text-slate-500">Chapters</dt>
              <dd className="tabular-nums mt-0.5 text-xl font-semibold text-slate-950">
                {allEntries.length}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">5-Mark Q&As</dt>
              <dd className="tabular-nums mt-0.5 text-xl font-semibold text-slate-950">
                {totalLongQuestions}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Split</dt>
              <dd className="tabular-nums mt-0.5 text-xl font-semibold text-slate-950">
                {proseCount} Prose · {poetryCount} Poetry
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Filter Bar */}
      <section aria-label="Filter long questions" className="no-print pt-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter by Prose or Poetry"
            className="flex flex-wrap items-center gap-1.5"
          >
            {GENRE_TABS.map((tab) => {
              const isSelected = genreFilter === tab.id;
              const count =
                tab.id === 'all' ? allEntries.length : tab.id === 'prose' ? proseCount : poetryCount;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setGenreFilter(tab.id)}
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

          <div className="relative w-full md:w-80">
            <label htmlFor="long-question-search" className="sr-only">
              Search Prose and Poetry long questions
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="long-question-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter, author, or question..."
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      {filteredEntries.length === 0 || !activeEntry ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <BookOpenText className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
            No matching Prose or Poetry questions found
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or viewing all Prose & Poetry chapters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Mobile Chapter Picker */}
          <div className="no-print lg:hidden">
            <label
              htmlFor="mobile-long-chapter-select"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-500"
            >
              Select Prose or Poetry Chapter
            </label>
            <select
              id="mobile-long-chapter-select"
              value={activeEntry.chapter.id}
              onChange={(e) => handleSelectChapter(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            >
              {filteredEntries.map(({ chapter, longSet }) => (
                <option key={chapter.id} value={chapter.id}>
                  Ch. {chapter.number} — {chapter.title} ({longSet.genre === 'prose' ? 'Prose' : 'Poetry'})
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Chapter Directory Sidebar */}
          <aside
            aria-label="Prose and Poetry chapters"
            className="no-print hidden lg:sticky lg:top-20 lg:col-span-4 lg:block"
          >
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                  Prose & Poetry Chapters ({filteredEntries.length})
                </p>
              </div>
              <ul className="divide-y divide-slate-100">
                {filteredEntries.map(({ chapter, longSet }) => {
                  const isActive = chapter.id === activeEntry.chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(chapter.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700 ${
                          isActive
                            ? 'bg-blue-50/80 text-blue-950'
                            : 'bg-white text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500">
                            <span
                              className={`font-semibold ${
                                isActive ? 'text-blue-900' : 'text-slate-600'
                              }`}
                            >
                              {longSet.genre === 'prose' ? 'Prose' : 'Poetry'}
                            </span>
                            {' · '}
                            <span className="tabular-nums">Ch. {chapter.number}</span>
                          </p>
                          <p
                            className={`mt-0.5 text-sm font-semibold leading-snug ${
                              isActive ? 'text-blue-950' : 'text-slate-900'
                            }`}
                          >
                            {chapter.title}
                          </p>
                        </div>
                        <span className="tabular-nums shrink-0 pt-0.5 text-xs font-medium text-slate-500">
                          {longSet.questions.length} Q&As
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Active Chapter Long Questions & Answers Panel */}
          <section
            aria-label={`${activeEntry.chapter.title} 5-mark questions and answers`}
            className="lg:col-span-8"
          >
            {/* Chapter Header Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    <span className="font-semibold uppercase tracking-[0.12em] text-blue-900">
                      {activeEntry.longSet.genre === 'prose' ? 'Prose' : 'Poetry'}
                    </span>
                    {' · '}
                    <span className="tabular-nums">Chapter {activeEntry.chapter.number}</span>
                    {' · '}
                    <span>{activeEntry.chapter.subtitle.replace(/^(Prose|Poetry)\s*·\s*/i, '')}</span>
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-950 sm:text-3xl">
                    {activeEntry.chapter.title}
                  </h2>
                  <p className="tabular-nums mt-1.5 text-xs font-medium text-slate-500">
                    {activeEntry.longSet.questions.length} Long Questions · 5 Marks Each ·{' '}
                    Prepared by {TEACHER_INFO.name}
                  </p>
                </div>

                <div className="no-print flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectChapterTest(activeEntry.chapter)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                  >
                    <span>Take MCQ Test</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Study Utility Bar */}
              <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAllAnswersForChapter(!allVisible)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
                  >
                    {allVisible ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Hide All Answers</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Show All Answers</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print Study Sheet</span>
                </button>
              </div>
            </div>

            {/* 5-Mark Question & Answer Cards */}
            <div data-testid="long-questions-list" className="mt-5 space-y-5">
              {activeEntry.longSet.questions.map((item, idx) => {
                const isAnswerVisible = !hiddenAnswerIds[item.id];
                const answerPanelId = `answer-panel-${item.id}`;

                return (
                  <article
                    key={item.id}
                    className="print-break-avoid rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-slate-500">
                        <span className="tabular-nums font-semibold uppercase tracking-[0.12em] text-blue-900">
                          Question {idx + 1}
                        </span>
                        {' · '}
                        <span className="tabular-nums font-semibold text-slate-800">
                          {item.marks} Marks
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => toggleAnswer(item.id)}
                        aria-expanded={isAnswerVisible}
                        aria-controls={answerPanelId}
                        className="no-print inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        {isAnswerVisible ? (
                          <>
                            <span>Hide Answer</span>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <span>Show Answer</span>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-slate-950 sm:text-xl">
                      {item.question}
                    </h3>

                    <div
                      id={answerPanelId}
                      className={`print-always-show mt-4 border-t border-slate-100 pt-4 ${
                        isAnswerVisible ? 'block' : 'hidden'
                      }`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">
                        Model Answer
                      </p>

                      <div className="mt-2.5 space-y-3 text-sm leading-7 text-slate-800 sm:text-[15px]">
                        {item.answer.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>

                      <div className="mt-5 rounded-lg border border-slate-200/80 bg-slate-50/80 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                          Key Points to Remember
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-700">
                          {item.keyPoints.map((point, kIdx) => (
                            <li key={kIdx} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-900"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Previous / Next Chapter Pagination */}
            {(previousEntry || nextEntry) && (
              <nav
                aria-label="Chapter pagination"
                className="no-print mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between"
              >
                {previousEntry ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(previousEntry.chapter.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-left text-sm font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    <span className="truncate">
                      Ch. {previousEntry.chapter.number}: {previousEntry.chapter.title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextEntry && (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(nextEntry.chapter.id)}
                    className="inline-flex min-h-[44px] items-center justify-end gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-right text-sm font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:ml-auto"
                  >
                    <span className="truncate">
                      Ch. {nextEntry.chapter.number}: {nextEntry.chapter.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  </button>
                )}
              </nav>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
