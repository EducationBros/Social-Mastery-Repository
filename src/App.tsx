import { useEffect, useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import { ALL_CHAPTERS, getChapterById } from './data/allChapters';
import { BackgroundAudioBar } from './components/BackgroundAudioBar';
import { BoardDrillView, DrillMode } from './components/BoardDrillView';
import { ChapterSheet } from './components/ChapterSheet';
import { ChapterSidebar } from './components/ChapterSidebar';
import { DelimitationCommissionView } from './components/DelimitationCommissionView';
import { AppTab, Header } from './components/Header';
import { MapLabView } from './components/MapLabView';
import { NcertGuideView } from './components/NcertGuideView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { WorkspaceSearchBar } from './components/WorkspaceSearchBar';

const STORAGE_KEY = 'cbse-087-2027-revised-chapters';

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('notes');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('ch-1');
  const [mapChapterFilter, setMapChapterFilter] = useState<number | null>(null);
  const [mapItemId, setMapItemId] = useState<string | null>(null);
  const [drillInitialMode, setDrillInitialMode] = useState<DrillMode>('intelligence-hub');
  const [drillResetTick, setDrillResetTick] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('cbse-087-dark-mode');
      return saved ? (JSON.parse(saved) as boolean) : false;
    } catch {
      return false;
    }
  });
  const [revisedIds, setRevisedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('cbse-087-dark-mode', JSON.stringify(isDarkMode));
    } catch {
      // ignore
    }
  }, [isDarkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(revisedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [revisedIds]);

  const currentChapter = getChapterById(selectedChapterId) || ALL_CHAPTERS[0];
  const currentIdx = ALL_CHAPTERS.findIndex((c) => c.id === currentChapter.id);

  const handleToggleRevised = (id: string) => {
    setRevisedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNavigateChapter = (direction: 'prev' | 'next') => {
    const nextIndex = direction === 'prev' ? currentIdx - 1 : currentIdx + 1;
    const target = ALL_CHAPTERS[nextIndex];
    if (target) {
      setSelectedChapterId(target.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenMapChallenge = (chapterNumber: number) => {
    setMapItemId(null);
    setMapChapterFilter(chapterNumber);
    setActiveTab('map-lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMapItemFromSearch = (itemId: string) => {
    setMapChapterFilter(null);
    setMapItemId(itemId);
    setActiveTab('map-lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToChapter = (id: string) => {
    setSelectedChapterId(id);
    setActiveTab('notes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AudioProvider>
      <div
        className={`min-h-screen flex flex-col relative transition-colors ${
          isDarkMode
            ? 'bg-[#090d14] text-zinc-100'
            : 'text-[#171513] bg-gradient-to-br from-[#FDE68A]/60 via-[#E0F2FE] to-[#FECDD3]/60'
        }`}
      >
        {/* Scenic Social Science Wallpaper Layer */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden no-print" aria-hidden="true">
          <img
            src={
              isDarkMode
                ? '/src/assets/images/dark_mode_social_science_wallpaper_1796388111677.jpg'
                : '/src/assets/images/social_science_wallpaper_1796310524268.jpg'
            }
            alt=""
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-center transition-all ${
              isDarkMode
                ? 'opacity-85 brightness-100 contrast-105 saturate-115 scale-[1.01]'
                : 'opacity-90 scale-[1.01]'
            }`}
          />
          <div
            className={`absolute inset-0 ${
              isDarkMode
                ? 'bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.12),transparent_48%),radial-gradient(circle_at_80%_25%,rgba(245,158,11,0.10),transparent_46%),linear-gradient(180deg,rgba(9,13,20,0.42)_0%,rgba(9,13,20,0.58)_100%)]'
                : 'bg-[radial-gradient(circle_at_12%_18%,rgba(194,65,12,0.18),transparent_45%),radial-gradient(circle_at_88%_16%,rgba(13,148,136,0.20),transparent_45%),radial-gradient(circle_at_50%_86%,rgba(30,58,138,0.18),transparent_50%),linear-gradient(180deg,rgba(251,249,245,0.18)_0%,rgba(251,249,245,0.34)_100%)]'
            }`}
          />
        </div>

        <Header
          activeTab={activeTab}
          onChangeTab={(tab) => {
            if (tab === 'map-lab') {
              setMapChapterFilter(null);
              setMapItemId(null);
            }
            setActiveTab(tab);
          }}
          onStartQuickDrill={() => {
            setDrillInitialMode('mock-2027');
            setDrillResetTick((t) => t + 1);
            setActiveTab('board-drill');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        />

        <main className="flex-1 relative z-10">
          {activeTab === 'notes' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
              <WorkspaceSearchBar
                revisedIds={revisedIds}
                onSelectChapter={(id) => {
                  setSelectedChapterId(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectMapItem={handleSelectMapItemFromSearch}
                onOpenDelimitation={() => {
                  setActiveTab('delimitation');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />

              {/* Mobile Chapter Selector + Install App */}
              <div className="lg:hidden mb-5 space-y-2.5">
                <div className="flex items-center gap-2 bg-[#FBF9F5]/92 dark:bg-zinc-900/78 backdrop-blur-md border border-[#E5E0D5] dark:border-zinc-700/70 rounded-xl px-3.5 py-2.5">
                  <label
                    htmlFor="mobile-ch-select"
                    className="text-xs font-medium text-stone-700 dark:text-zinc-300 shrink-0"
                  >
                    Chapter:
                  </label>
                  <select
                    id="mobile-ch-select"
                    value={currentChapter.id}
                    onChange={(e) => setSelectedChapterId(e.target.value)}
                    className="w-full text-xs bg-white dark:bg-zinc-800 border border-[#DDD6C8] dark:border-zinc-700 rounded-lg px-3 py-2 text-[#171513] dark:text-zinc-100"
                  >
                    {ALL_CHAPTERS.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Ch. {ch.number}: {ch.title} ({ch.subject})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end">
                  <PWAInstallButton variant="primary" />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="hidden lg:block lg:col-span-3 sticky top-20">
                  <ChapterSidebar
                    selectedChapterId={currentChapter.id}
                    revisedIds={revisedIds}
                    onSelectChapter={(id) => {
                      setSelectedChapterId(id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                </div>

                <div className="lg:col-span-9">
                  <ChapterSheet
                    key={currentChapter.id}
                    chapter={currentChapter}
                    isRevised={revisedIds.includes(currentChapter.id)}
                    onToggleRevised={handleToggleRevised}
                    onNavigateChapter={handleNavigateChapter}
                    onOpenMapChallenge={handleOpenMapChallenge}
                    hasPrev={currentIdx > 0}
                    hasNext={currentIdx < ALL_CHAPTERS.length - 1}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'map-lab' && (
            <MapLabView
              key={`${mapChapterFilter ?? 'all'}-${mapItemId ?? 'none'}`}
              initialChapterFilter={mapChapterFilter}
              initialItemId={mapItemId}
            />
          )}

          {activeTab === 'board-drill' && (
            <BoardDrillView key={`${drillInitialMode}-${drillResetTick}`} initialMode={drillInitialMode} />
          )}

          {activeTab === 'delimitation' && (
            <DelimitationCommissionView onJumpToChapter={handleJumpToChapter} />
          )}

          {activeTab === 'ncert-guide' && (
            <NcertGuideView onJumpToChapter={handleJumpToChapter} />
          )}
        </main>

        <footer className="relative z-10 border-t border-[#E5E0D5]/90 dark:border-zinc-800 bg-[#FBF9F5]/90 dark:bg-zinc-900/82 backdrop-blur-md mt-12 no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 dark:text-zinc-400">
            <p>
              CBSE Class 10 Social Science (Code 087) · 2026–27 Rationalised NCERT Edition
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <PWAInstallButton variant="subtle" />
              <button
                type="button"
                onClick={() => {
                  setDrillInitialMode('intelligence-hub');
                  setDrillResetTick((t) => t + 1);
                  setActiveTab('board-drill');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
              >
                10-Year Report &amp; 7 PDFs
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrillInitialMode('past-10y');
                  setDrillResetTick((t) => t + 1);
                  setActiveTab('board-drill');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
              >
                10-Year Papers (2016–2026)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('map-lab')}
                className="hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
              >
                10-Year Map Cheat Sheet
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('delimitation');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
              >
                Delimitation Commission (2026)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('ncert-guide');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
              >
                NCERT Textbook Procurement
              </button>
            </div>
          </div>
        </footer>

        <BackgroundAudioBar onOpenChapter={handleJumpToChapter} />
        <OfflineIndicator />
      </div>
    </AudioProvider>
  );
}

export default App;
