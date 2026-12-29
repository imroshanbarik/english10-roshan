import { ExamAttempt, StudentInfo } from '../types/exam';

const ATTEMPTS_KEY = 'class10_english_attempts_v1';
const STUDENT_KEY = 'class10_english_student_v1';

export function loadAttempts(): ExamAttempt[] {
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: ExamAttempt): ExamAttempt[] {
  const existing = loadAttempts();
  const updated = [attempt, ...existing].slice(0, 100);
  try {
    window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota issues cleanly
  }
  return updated;
}

export function clearAttempts(): void {
  try {
    window.localStorage.removeItem(ATTEMPTS_KEY);
  } catch {
    // Ignore
  }
}

export function loadSavedStudent(): StudentInfo {
  try {
    const raw = window.localStorage.getItem(STUDENT_KEY);
    if (!raw) return { name: '', schoolName: '', rollNo: '' };
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      schoolName: typeof parsed?.schoolName === 'string' ? parsed.schoolName : '',
      rollNo: typeof parsed?.rollNo === 'string' ? parsed.rollNo : '',
    };
  } catch {
    return { name: '', schoolName: '', rollNo: '' };
  }
}

export function saveStudent(student: StudentInfo): void {
  try {
    window.localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
  } catch {
    // Ignore
  }
}
