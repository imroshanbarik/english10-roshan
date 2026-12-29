import { ChapterCategory, ChapterTest } from '../types/exam';
import { GRAMMAR_CHAPTERS } from './grammarChapters';
import { MODEL_SETS } from './modelSets';
import { NON_DETAILED_CHAPTERS } from './nonDetailedChapters';
import { PROSE_POETRY_CHAPTERS } from './prosePoetryChapters';

export const ALL_CHAPTERS: ChapterTest[] = [
  ...PROSE_POETRY_CHAPTERS,
  ...NON_DETAILED_CHAPTERS,
  ...GRAMMAR_CHAPTERS,
  ...MODEL_SETS,
];

export const CATEGORY_TABS: {
  id: ChapterCategory | 'all';
  label: string;
  shortLabel: string;
}[] = [
  { id: 'all', label: 'All Chapters', shortLabel: 'All' },
  { id: 'prose-poetry', label: 'Prose & Poetry', shortLabel: 'Prose & Poetry' },
  { id: 'non-detailed', label: 'Non-Detailed', shortLabel: 'Non-Detailed' },
  { id: 'grammar', label: 'Grammar', shortLabel: 'Grammar' },
  { id: 'model-sets', label: 'Model Sets', shortLabel: 'Model Sets' },
];

export const TEACHER_INFO = {
  name: 'Roshan Barik',
  role: 'Creator & Teacher',
  course: 'Class 10 English (SLE) — AHSC Exam',
  sourceBook: 'Objective MCQ Practice',
};
