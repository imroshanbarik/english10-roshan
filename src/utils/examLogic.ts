import {
  ChapterCategory,
  ChapterLongQuestions,
  ChapterTest,
  EvaluationSummary,
  ProsePoetryGenre,
  Question,
  QuestionResult,
  StudentInfo,
  StudentValidationErrors,
} from '../types/exam';

export const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function sanitizeStudentInfo(info: StudentInfo): StudentInfo {
  return {
    name: info.name.trim(),
    schoolName: info.schoolName.trim(),
    rollNo: info.rollNo.trim(),
  };
}

export function validateStudentInfo(info: StudentInfo): StudentValidationErrors {
  const errors: StudentValidationErrors = {};
  const cleaned = sanitizeStudentInfo(info);

  if (!cleaned.name) {
    errors.name = 'Please enter your full name.';
  } else if (cleaned.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!cleaned.schoolName) {
    errors.schoolName = 'Please enter your school name.';
  } else if (cleaned.schoolName.length < 2) {
    errors.schoolName = 'School name must be at least 2 characters.';
  }

  if (!cleaned.rollNo) {
    errors.rollNo = 'Please enter your roll number.';
  }

  return errors;
}

export function hasValidationErrors(errors: StudentValidationErrors): boolean {
  return Boolean(errors.name || errors.schoolName || errors.rollNo);
}

export function getGradeAndRemark(percentage: number): {
  grade: string;
  remark: string;
} {
  if (percentage >= 90) {
    return { grade: 'A1', remark: 'Outstanding Performance' };
  }
  if (percentage >= 80) {
    return { grade: 'A2', remark: 'Excellent Understanding' };
  }
  if (percentage >= 70) {
    return { grade: 'B1', remark: 'Very Good Effort' };
  }
  if (percentage >= 60) {
    return { grade: 'B2', remark: 'Good Progress' };
  }
  if (percentage >= 45) {
    return { grade: 'C', remark: 'Satisfactory — Keep Revising' };
  }
  if (percentage >= 33) {
    return { grade: 'D', remark: 'Pass — Practice More Questions' };
  }
  return { grade: 'F', remark: 'Needs Revision — Review the Answer Key' };
}

export function evaluateExam(
  questions: Question[],
  answers: Record<string, number>
): EvaluationSummary {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const results: QuestionResult[] = questions.map((question, idx) => {
    const rawSelection = answers[question.id];
    const hasAnswer =
      typeof rawSelection === 'number' &&
      rawSelection >= 0 &&
      rawSelection <= 3;
    const selectedIndex = hasAnswer ? rawSelection : null;

    let status: QuestionResult['status'] = 'unanswered';
    if (selectedIndex === null) {
      unansweredCount += 1;
      status = 'unanswered';
    } else if (selectedIndex === question.correctIndex) {
      correctCount += 1;
      status = 'correct';
    } else {
      incorrectCount += 1;
      status = 'incorrect';
    }

    return {
      question,
      questionNumber: idx + 1,
      selectedIndex,
      correctIndex: question.correctIndex,
      status,
    };
  });

  const totalQuestions = questions.length;
  const attemptedCount = correctCount + incorrectCount;
  const percentage =
    totalQuestions === 0
      ? 0
      : Math.round((correctCount / totalQuestions) * 100);
  const { grade, remark } = getGradeAndRemark(percentage);

  return {
    totalQuestions,
    attemptedCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    percentage,
    grade,
    remark,
    results,
  };
}

export function filterChapters(
  chapters: ChapterTest[],
  category: ChapterCategory | 'all',
  query: string
): ChapterTest[] {
  const normalizedQuery = query.trim().toLowerCase();

  return chapters.filter((chapter) => {
    const matchesCategory =
      category === 'all' || chapter.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      chapter.title.toLowerCase().includes(normalizedQuery) ||
      chapter.subtitle.toLowerCase().includes(normalizedQuery) ||
      chapter.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getExamDurationMinutes(questionCount: number): number {
  return Math.max(0, Math.floor(questionCount));
}

export function getExamDurationSeconds(questionCount: number): number {
  return getExamDurationMinutes(questionCount) * 60;
}

export function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function validateQuestionBank(chapters: ChapterTest[]): string[] {
  const issues: string[] = [];
  const seenChapterIds = new Set<string>();
  const seenQuestionIds = new Set<string>();

  for (const chapter of chapters) {
    if (seenChapterIds.has(chapter.id)) {
      issues.push(`Duplicate chapter ID: ${chapter.id}`);
    }
    seenChapterIds.add(chapter.id);

    if (chapter.questions.length === 0) {
      issues.push(`Chapter ${chapter.id} has no questions.`);
    }

    if (chapter.estimatedMinutes !== chapter.questions.length) {
      issues.push(
        `Chapter ${chapter.id} estimatedMinutes (${chapter.estimatedMinutes}) must equal question count (${chapter.questions.length}).`
      );
    }

    if (chapter.estimatedMinutes !== chapter.questions.length) {
      issues.push(
        `Chapter ${chapter.id} estimatedMinutes (${chapter.estimatedMinutes}) must equal question count (${chapter.questions.length}).`
      );
    }

    for (const q of chapter.questions) {
      if (seenQuestionIds.has(q.id)) {
        issues.push(`Duplicate question ID: ${q.id}`);
      }
      seenQuestionIds.add(q.id);

      if (!q.prompt.trim()) {
        issues.push(`Question ${q.id} has empty prompt.`);
      }

      if (q.options.length !== 4) {
        issues.push(`Question ${q.id} does not have exactly 4 options.`);
      }

      const trimmedOptions = q.options.map((o) => o.trim());
      if (trimmedOptions.some((o) => !o)) {
        issues.push(`Question ${q.id} has an empty option.`);
      }

      const uniqueOptions = new Set(trimmedOptions.map((o) => o.toLowerCase()));
      if (uniqueOptions.size !== 4) {
        issues.push(`Question ${q.id} has duplicate options.`);
      }

      if (q.correctIndex < 0 || q.correctIndex > 3) {
        issues.push(`Question ${q.id} has invalid correctIndex: ${q.correctIndex}`);
      }
    }
  }

  return issues;
}

export interface LongQuestionEntry {
  chapter: ChapterTest;
  longSet: ChapterLongQuestions;
}

export function buildLongQuestionEntries(
  chapters: ChapterTest[],
  longSets: ChapterLongQuestions[]
): LongQuestionEntry[] {
  const byChapterId = new Map(chapters.map((ch) => [ch.id, ch]));
  const entries: LongQuestionEntry[] = [];

  for (const longSet of longSets) {
    const chapter = byChapterId.get(longSet.chapterId);
    if (chapter && chapter.category === 'prose-poetry') {
      entries.push({ chapter, longSet });
    }
  }

  return entries.sort((a, b) => a.chapter.number - b.chapter.number);
}

export function filterLongQuestionEntries(
  entries: LongQuestionEntry[],
  genre: ProsePoetryGenre | 'all',
  query: string
): LongQuestionEntry[] {
  const normalizedQuery = query.trim().toLowerCase();

  return entries.filter(({ chapter, longSet }) => {
    if (genre !== 'all' && longSet.genre !== genre) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    if (
      chapter.title.toLowerCase().includes(normalizedQuery) ||
      chapter.subtitle.toLowerCase().includes(normalizedQuery) ||
      longSet.genre.toLowerCase().includes(normalizedQuery)
    ) {
      return true;
    }

    return longSet.questions.some(
      (q) =>
        q.question.toLowerCase().includes(normalizedQuery) ||
        q.keyPoints.some((point) => point.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function validateLongQuestions(
  chapters: ChapterTest[],
  longSets: ChapterLongQuestions[]
): string[] {
  const issues: string[] = [];
  const chapterById = new Map(chapters.map((ch) => [ch.id, ch]));
  const expectedProsePoetryIds = new Set(
    chapters.filter((ch) => ch.category === 'prose-poetry').map((ch) => ch.id)
  );
  const coveredChapterIds = new Set<string>();
  const seenQuestionIds = new Set<string>();

  for (const set of longSets) {
    const chapter = chapterById.get(set.chapterId);
    if (!chapter) {
      issues.push(`Long question set references unknown chapter: ${set.chapterId}`);
      continue;
    }

    if (chapter.category !== 'prose-poetry') {
      issues.push(
        `Long question set is only allowed for prose-poetry, found ${chapter.category} (${chapter.id}).`
      );
    }

    if (coveredChapterIds.has(set.chapterId)) {
      issues.push(`Duplicate long question set for chapter: ${set.chapterId}`);
    }
    coveredChapterIds.add(set.chapterId);

    if (set.genre !== 'prose' && set.genre !== 'poetry') {
      issues.push(`Invalid genre for chapter ${set.chapterId}: ${set.genre}`);
    }

    if (set.questions.length === 0) {
      issues.push(`Chapter ${set.chapterId} has no 5-mark long questions.`);
    }

    for (const q of set.questions) {
      if (seenQuestionIds.has(q.id)) {
        issues.push(`Duplicate long question ID: ${q.id}`);
      }
      seenQuestionIds.add(q.id);

      if (q.marks !== 5) {
        issues.push(`Long question ${q.id} does not have marks set to 5.`);
      }

      if (!q.question.trim()) {
        issues.push(`Long question ${q.id} has empty question text.`);
      }

      const fullAnswer = q.answer.join(' ').trim();
      if (fullAnswer.length < 150) {
        issues.push(`Long question ${q.id} answer is too short for a 5-mark response.`);
      }

      if (q.keyPoints.length < 3 || q.keyPoints.some((p) => !p.trim())) {
        issues.push(`Long question ${q.id} should have at least 3 non-empty key points.`);
      }
    }
  }

  for (const id of expectedProsePoetryIds) {
    if (!coveredChapterIds.has(id)) {
      issues.push(`Missing 5-mark long questions for prose-poetry chapter: ${id}`);
    }
  }

  return issues;
}

