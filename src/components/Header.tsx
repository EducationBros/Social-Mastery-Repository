import React from 'react';
import { Moon, Sun } from 'lucide-react';

export type AppTab = 'notes' | 'map-lab' | 'board-drill' | 'delimitation' | 'ncert-guide';

interface HeaderProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  onStartQuickDrill: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onChangeTab,
  onStartQuickDrill,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const navItems: { id: AppTab; label: string }[] = [
    { id: 'notes', label: 'Study Notes' },
    { id: 'map-lab', label: 'Map Mastery' },
    { id: 'board-drill', label: 'Board Drills' },
    { id: 'delimitation', label: 'Delimitation 2026' },
    { id: 'ncert-guide', label: 'NCERT Guide' },
  ];

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors ${
        isDarkMode
          ? 'bg-zinc-950/82 border-zinc-800 text-zinc-100'
          : 'bg-[#FBF9F5]/88 border-[#E5E0D5] text-[#171513]'
      }`}
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#C2410C] via-[#0F766E] via-[#1E3A8A] to-[#D97706]"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          onClick={() => onChangeTab('notes')}
          className={`text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 font-editorial cursor-pointer ${
            isDarkMode ? 'text-zinc-100' : 'text-[#171513]'
          }`}
        >
          Social Science Folio 087
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`text-xs sm:text-sm font-medium py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? isDarkMode
                      ? 'border-sky-400 text-sky-400'
                      : 'border-[#1E3A8A] text-[#1E3A8A]'
                    : isDarkMode
                    ? 'border-transparent text-zinc-400 hover:text-zinc-100 hover:border-zinc-600'
                    : 'border-transparent text-stone-600 hover:text-[#171513] hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions & Dark Mode Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Toggle dark mode"
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isDarkMode
                ? 'bg-zinc-900 border-zinc-700 text-amber-400 hover:bg-zinc-800'
                : 'bg-white border-[#DDD6C8] text-stone-700 hover:bg-stone-50'
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="hidden sm:flex items-center">
            <button
              onClick={onStartQuickDrill}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              2027 Mock Drill
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
