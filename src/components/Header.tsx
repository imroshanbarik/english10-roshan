import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ChapterCategory } from '../types/exam';

export type AppView = 'home' | 'register' | 'exam' | 'results' | 'history' | 'long-answers';

interface HeaderProps {
  currentView: AppView;
  activeCategory: ChapterCategory | 'all';
  attemptCount: number;
  onGoHome: (category?: ChapterCategory | 'all') => void;
  onStartQuickTest: () => void;
  onOpenHistory: () => void;
  onOpenLongQuestions: () => void;
}

export function Header({
  currentView,
  activeCategory,
  attemptCount,
  onGoHome,
  onStartQuickTest,
  onOpenHistory,
  onOpenLongQuestions,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  const navItems: {
    id: string;
    label: string;
    active: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'all',
      label: 'Chapters',
      active: currentView === 'home' && activeCategory === 'all',
      onClick: () => onGoHome('all'),
    },
    {
      id: 'prose-poetry',
      label: 'Prose & Poetry',
      active: currentView === 'home' && activeCategory === 'prose-poetry',
      onClick: () => onGoHome('prose-poetry'),
    },
    {
      id: 'long-answers',
      label: '5-Mark Q&A',
      active: currentView === 'long-answers',
      onClick: onOpenLongQuestions,
    },
    {
      id: 'non-detailed',
      label: 'Non-Detailed',
      active: currentView === 'home' && activeCategory === 'non-detailed',
      onClick: () => onGoHome('non-detailed'),
    },
    {
      id: 'grammar',
      label: 'Grammar',
      active: currentView === 'home' && activeCategory === 'grammar',
      onClick: () => onGoHome('grammar'),
    },
    {
      id: 'history',
      label: attemptCount > 0 ? `My Scores (${attemptCount})` : 'My Scores',
      active: currentView === 'history',
      onClick: onOpenHistory,
    },
  ];

  const isExamMode = currentView === 'exam';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        {isExamMode ? (
          <span className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
            Roshan Barik
          </span>
        ) : (
          <button
            type="button"
            onClick={() => handleNavClick(() => onGoHome('all'))}
            className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-slate-900 transition-colors hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 sm:text-xl"
          >
            Roshan Barik
          </button>
        )}

        {/* Zone 2: Desktop Navigation Links (hidden in focused exam mode) */}
        {!isExamMode && (
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                aria-current={item.active ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                  item.active
                    ? 'text-blue-900 underline decoration-blue-800 decoration-2 underline-offset-8'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Zone 3: Exam Context Label OR Single Primary Action + Mobile Menu Trigger */}
        {isExamMode ? (
          <p className="shrink-0 whitespace-nowrap text-xs font-medium text-slate-600 sm:text-sm">
            Class 10 English Test
          </p>
        ) : (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => handleNavClick(onStartQuickTest)}
              className="inline-flex min-h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-blue-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 sm:px-4"
            >
              Start a Test
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        )}
      </div>

      {/* Collapsible Mobile Menu */}
      {!isExamMode && mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.onClick)}
                aria-current={item.active ? 'page' : undefined}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-blue-50 text-blue-900'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
