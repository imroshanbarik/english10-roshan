import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_CHAPTERS } from '../data/chapters';
import { PROSE_POETRY_LONG_QUESTIONS } from '../data/longQuestions';
import {
  buildLongQuestionEntries,
  evaluateExam,
  filterChapters,
  filterLongQuestionEntries,
  formatDuration,
  getExamDurationMinutes,
  getExamDurationSeconds,
  getGradeAndRemark,
  hasValidationErrors,
  validateLongQuestions,
  validateQuestionBank,
  validateStudentInfo,
} from './examLogic';

test('validateQuestionBank confirms all 27 chapters and all MCQs have 4 unique options and valid keys', () => {
  assert.equal(ALL_CHAPTERS.length, 27);
  const issues = validateQuestionBank(ALL_CHAPTERS);
  assert.deepEqual(issues, [], `Found question bank issues:\n${issues.join('\n')}`);

  const totalQuestions = ALL_CHAPTERS.reduce(
    (sum, chapter) => sum + chapter.questions.length,
    0
  );
  assert.ok(totalQuestions >= 600, `Expected at least 600 questions, got ${totalQuestions}`);
});

test('validateStudentInfo rejects empty or whitespace fields and accepts valid input', () => {
  const emptyErrors = validateStudentInfo({ name: '', schoolName: '   ', rollNo: '' });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.schoolName);
  assert.ok(emptyErrors.rollNo);

  const validErrors = validateStudentInfo({
    name: 'Aarav Mohanty',
    schoolName: 'Jajpur Zilla School',
    rollNo: '10A-14',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('evaluateExam calculates correct, incorrect, unanswered counts and percentage accurately', () => {
  const sampleQuestions = ALL_CHAPTERS[0].questions.slice(0, 4);
  const answers: Record<string, number> = {
    [sampleQuestions[0].id]: sampleQuestions[0].correctIndex,
    [sampleQuestions[1].id]: sampleQuestions[1].correctIndex,
    [sampleQuestions[2].id]: (sampleQuestions[2].correctIndex + 1) % 4,
    // sampleQuestions[3] intentionally unanswered
  };

  const summary = evaluateExam(sampleQuestions, answers);
  assert.equal(summary.totalQuestions, 4);
  assert.equal(summary.attemptedCount, 3);
  assert.equal(summary.correctCount, 2);
  assert.equal(summary.incorrectCount, 1);
  assert.equal(summary.unansweredCount, 1);
  assert.equal(summary.percentage, 50);
  assert.equal(summary.grade, 'C');
  assert.equal(summary.results[0].status, 'correct');
  assert.equal(summary.results[2].status, 'incorrect');
  assert.equal(summary.results[3].status, 'unanswered');
});

test('filterChapters filters accurately by category and search text', () => {
  const grammarOnly = filterChapters(ALL_CHAPTERS, 'grammar', '');
  assert.equal(grammarOnly.length, 9);

  const nonDetailedOnly = filterChapters(ALL_CHAPTERS, 'non-detailed', '');
  assert.equal(nonDetailedOnly.length, 4);

  const searchResult = filterChapters(ALL_CHAPTERS, 'all', 'Letter');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].title, 'A Letter to God');
});

test('formatDuration and getGradeAndRemark handle boundaries cleanly', () => {
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(65), '01:05');
  assert.equal(formatDuration(3599), '59:59');
  assert.equal(getGradeAndRemark(95).grade, 'A1');
  assert.equal(getGradeAndRemark(20).grade, 'F');
  assert.equal(getExamDurationMinutes(25), 25);
  assert.equal(getExamDurationSeconds(19), 19 * 60);
  assert.equal(getExamDurationMinutes(0), 0);
  assert.ok(ALL_CHAPTERS.every((ch) => ch.estimatedMinutes === ch.questions.length));
});

test('validateLongQuestions covers all 10 Prose & Poetry chapters only and excludes Non-Detailed, Grammar, and Model Sets', () => {
  const issues = validateLongQuestions(ALL_CHAPTERS, PROSE_POETRY_LONG_QUESTIONS);
  assert.deepEqual(issues, [], `Found long question issues:\n${issues.join('\n')}`);

  const entries = buildLongQuestionEntries(ALL_CHAPTERS, PROSE_POETRY_LONG_QUESTIONS);
  assert.equal(entries.length, 10);
  assert.ok(entries.every((e) => e.chapter.category === 'prose-poetry'));
  assert.equal(entries.filter((e) => e.longSet.genre === 'prose').length, 5);
  assert.equal(entries.filter((e) => e.longSet.genre === 'poetry').length, 5);

  const totalLongQuestions = entries.reduce((sum, e) => sum + e.longSet.questions.length, 0);
  assert.equal(totalLongQuestions, 30);

  // Confirm validation rejects a non-detailed chapter if accidentally added
  const nonDetailedChapter = ALL_CHAPTERS.find((ch) => ch.category === 'non-detailed');
  const grammarChapter = ALL_CHAPTERS.find((ch) => ch.category === 'grammar');
  assert.ok(nonDetailedChapter);
  assert.ok(grammarChapter);

  const invalidIssues = validateLongQuestions(ALL_CHAPTERS, [
    ...PROSE_POETRY_LONG_QUESTIONS,
    {
      chapterId: nonDetailedChapter.id,
      genre: 'prose',
      questions: [PROSE_POETRY_LONG_QUESTIONS[0].questions[0]],
    },
    {
      chapterId: grammarChapter.id,
      genre: 'prose',
      questions: [PROSE_POETRY_LONG_QUESTIONS[0].questions[1]],
    },
  ]);
  assert.ok(invalidIssues.some((msg) => msg.includes('non-detailed')));
  assert.ok(invalidIssues.some((msg) => msg.includes('grammar')));
});

test('filterLongQuestionEntries filters accurately by prose, poetry, and search query', () => {
  const entries = buildLongQuestionEntries(ALL_CHAPTERS, PROSE_POETRY_LONG_QUESTIONS);

  const proseOnly = filterLongQuestionEntries(entries, 'prose', '');
  assert.equal(proseOnly.length, 5);

  const poetryOnly = filterLongQuestionEntries(entries, 'poetry', '');
  assert.equal(poetryOnly.length, 5);

  const byAuthor = filterLongQuestionEntries(entries, 'poetry', 'Tagore');
  assert.equal(byAuthor.length, 1);
  assert.equal(byAuthor[0].chapter.title, 'The Flower School');

  const byKeyword = filterLongQuestionEntries(entries, 'all', 'formalin');
  assert.equal(byKeyword.length, 1);
  assert.equal(byKeyword[0].chapter.title, 'From the Formalin Jar');
});

