import React from 'react';

export type AppTab = 'notes' | 'map-lab' | 'board-drill' | 'ncert-guide';

interface HeaderProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  onStartQuickDrill: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onChangeTab,
  onStartQuickDrill,
}) => {
  const navItems: { id: AppTab; label: string }[] = [
    { id: 'notes', label: 'Study Notes' },
    { id: 'map-lab', label: 'Map Mastery' },
    { id: 'board-drill', label: 'Board Drills' },
    { id: 'ncert-guide', label: 'NCERT Guide' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FBF9F5]/88 backdrop-blur-md border-b border-[#E5E0D5]">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#C2410C] via-[#0F766E] via-[#1E3A8A] to-[#D97706]"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          onClick={() => onChangeTab('notes')}
          className="text-lg sm:text-xl font-semibold tracking-tight text-[#171513] whitespace-nowrap shrink-0 font-editorial cursor-pointer"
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
                    ? 'border-[#1E3A8A] text-[#1E3A8A]'
                    : 'border-transparent text-stone-600 hover:text-[#171513] hover:border-stone-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            onClick={onStartQuickDrill}
            className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            2027 Mock Drill
          </button>
        </div>
      </div>
    </header>
  );
};
