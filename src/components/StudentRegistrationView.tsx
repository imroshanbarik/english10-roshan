import { ArrowLeft, ArrowRight, ClipboardCheck, Clock, FileQuestion } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TEACHER_INFO } from '../data/chapters';
import { ChapterTest, StudentInfo, StudentValidationErrors } from '../types/exam';
import {
  getExamDurationMinutes,
  hasValidationErrors,
  sanitizeStudentInfo,
  validateStudentInfo,
} from '../utils/examLogic';

interface StudentRegistrationViewProps {
  chapters: ChapterTest[];
  selectedChapter: ChapterTest;
  initialStudent: StudentInfo;
  onChangeChapter: (chapter: ChapterTest) => void;
  onStartExam: (student: StudentInfo, chapter: ChapterTest) => void;
  onBack: () => void;
}

export function StudentRegistrationView({
  chapters,
  selectedChapter,
  initialStudent,
  onChangeChapter,
  onStartExam,
  onBack,
}: StudentRegistrationViewProps) {
  const [name, setName] = useState(initialStudent.name);
  const [schoolName, setSchoolName] = useState(initialStudent.schoolName);
  const [rollNo, setRollNo] = useState(initialStudent.rollNo);
  const [errors, setErrors] = useState<StudentValidationErrors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const handleFieldChange = (field: keyof StudentInfo, value: string) => {
    const nextInfo: StudentInfo = {
      name: field === 'name' ? value : name,
      schoolName: field === 'schoolName' ? value : schoolName,
      rollNo: field === 'rollNo' ? value : rollNo,
    };

    if (field === 'name') setName(value);
    if (field === 'schoolName') setSchoolName(value);
    if (field === 'rollNo') setRollNo(value);

    if (submittedOnce) {
      setErrors(validateStudentInfo(nextInfo));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedOnce(true);

    const candidate: StudentInfo = { name, schoolName, rollNo };
    const nextErrors = validateStudentInfo(candidate);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    onStartExam(sanitizeStudentInfo(candidate), selectedChapter);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to All Chapters</span>
      </button>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        {/* Main Student Details Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-900">
            Student Registration
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-semibold text-slate-950 sm:text-3xl">
            Enter Student Details
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Fill in your details below before beginning the chapter test. These details will appear
            on your final scorecard and printable report card.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {/* Chapter Selector */}
            <div>
              <label
                htmlFor="chapter-select"
                className="block text-sm font-semibold text-slate-800"
              >
                Selected Chapter Test
              </label>
              <select
                id="chapter-select"
                value={selectedChapter.id}
                onChange={(e) => {
                  const found = chapters.find((ch) => ch.id === e.target.value);
                  if (found) onChangeChapter(found);
                }}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
              >
                {chapters.map((chapter) => (
                  <option key={chapter.id} value={chapter.id}>
                    {chapter.categoryLabel} — {chapter.title} ({chapter.questions.length} Qs ·{' '}
                    {getExamDurationMinutes(chapter.questions.length)} min)
                  </option>
                ))}
              </select>
            </div>

            {/* Student Name */}
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-semibold text-slate-800"
              >
                Student Name <span className="text-rose-700">*</span>
              </label>
              <input
                id="student-name"
                name="studentName"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                placeholder="e.g., Aarav Mohanty"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'student-name-error' : undefined}
                className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-rose-600 bg-rose-50/40 focus:border-rose-700 focus:ring-rose-700/20'
                    : 'border-slate-300 bg-white focus:border-blue-800 focus:ring-blue-800/15'
                }`}
              />
              {errors.name && (
                <p
                  id="student-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700"
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* School Name */}
            <div>
              <label
                htmlFor="school-name"
                className="block text-sm font-semibold text-slate-800"
              >
                School Name <span className="text-rose-700">*</span>
              </label>
              <input
                id="school-name"
                name="schoolName"
                type="text"
                autoComplete="organization"
                value={schoolName}
                onChange={(e) => handleFieldChange('schoolName', e.target.value)}
                placeholder="e.g., Govt. High School, Bhubaneswar"
                aria-invalid={Boolean(errors.schoolName)}
                aria-describedby={errors.schoolName ? 'school-name-error' : undefined}
                className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.schoolName
                    ? 'border-rose-600 bg-rose-50/40 focus:border-rose-700 focus:ring-rose-700/20'
                    : 'border-slate-300 bg-white focus:border-blue-800 focus:ring-blue-800/15'
                }`}
              />
              {errors.schoolName && (
                <p
                  id="school-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700"
                >
                  {errors.schoolName}
                </p>
              )}
            </div>

            {/* Roll No. */}
            <div>
              <label
                htmlFor="roll-no"
                className="block text-sm font-semibold text-slate-800"
              >
                Roll No. <span className="text-rose-700">*</span>
              </label>
              <input
                id="roll-no"
                name="rollNo"
                type="text"
                value={rollNo}
                onChange={(e) => handleFieldChange('rollNo', e.target.value)}
                placeholder="e.g., 10A-14 or 24"
                aria-invalid={Boolean(errors.rollNo)}
                aria-describedby={errors.rollNo ? 'roll-no-error' : undefined}
                className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.rollNo
                    ? 'border-rose-600 bg-rose-50/40 focus:border-rose-700 focus:ring-rose-700/20'
                    : 'border-slate-300 bg-white focus:border-blue-800 focus:ring-blue-800/15'
                }`}
              />
              {errors.rollNo && (
                <p
                  id="roll-no-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-700"
                >
                  {errors.rollNo}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <span>Begin Chapter Test</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>

        {/* Chapter Test Summary & Guidelines Sidebar */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              {selectedChapter.categoryLabel} ·{' '}
              {selectedChapter.category === 'model-sets'
                ? `Set ${selectedChapter.number}`
                : `Chapter ${selectedChapter.number}`}
            </p>
            <h2 className="mt-1.5 font-display text-xl font-semibold text-slate-950">
              {selectedChapter.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{selectedChapter.subtitle}</p>

            <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-slate-600">
                  <FileQuestion className="h-4 w-4 text-blue-900" aria-hidden="true" />
                  <span>Total Questions</span>
                </dt>
                <dd className="tabular-nums font-semibold text-slate-950">
                  {selectedChapter.questions.length} MCQs
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-slate-600">
                  <Clock className="h-4 w-4 text-blue-900" aria-hidden="true" />
                  <span>Time Limit</span>
                </dt>
                <dd className="tabular-nums font-semibold text-slate-950">
                  {getExamDurationMinutes(selectedChapter.questions.length)} minutes
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="flex items-center gap-2 text-slate-600">
                  <ClipboardCheck className="h-4 w-4 text-blue-900" aria-hidden="true" />
                  <span>Marking Scheme</span>
                </dt>
                <dd className="font-semibold text-slate-950">1 mark each · No negative</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
            <h3 className="font-semibold text-slate-950">Test Instructions</h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              <li>Each question has 4 options (A, B, C, D) with one correct answer.</li>
              <li>
                Time limit is 1 minute per MCQ ({getExamDurationMinutes(selectedChapter.questions.length)}{' '}
                minutes total). The test submits automatically when the timer reaches 00:00.
              </li>
              <li>You can jump to any question or flag questions to revisit before submitting.</li>
              <li>
                After submitting, your score and the complete Answer Key with every right answer
                will be displayed immediately.
              </li>
            </ul>
            <p className="mt-4 border-t border-slate-200 pt-3 text-xs font-medium text-slate-600">
              {TEACHER_INFO.role}: <span className="font-semibold text-slate-900">{TEACHER_INFO.name}</span>
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
