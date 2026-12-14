import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { TheoryAndMindmapView } from './components/TheoryAndMindmapView';
import { SimulationsView } from './components/SimulationsView';
import { FlashcardsView } from './components/FlashcardsView';
import { ExamView } from './components/ExamView';
import { AppTab, ChapterId, ExamAttemptRecord, StudyProgress } from './types/chemistry';

const STORAGE_KEY = 'hoa12_kntt_hk1_progress_v1';

const DEFAULT_PROGRESS: StudyProgress = {
  completedLessonIds: [],
  masteredFlashcardIds: [],
  bookmarkedLessonIds: [],
  examHistory: [],
};

function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      masteredFlashcardIds: Array.isArray(parsed.masteredFlashcardIds) ? parsed.masteredFlashcardIds : [],
      bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds) ? parsed.bookmarkedLessonIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [selectedChapter, setSelectedChapter] = useState<ChapterId | 'all'>('all');
  const [theoryMode, setTheoryMode] = useState<'lessons' | 'mindmap'>('mindmap');
  const [progress, setProgress] = useState<StudyProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors safely
    }
  }, [progress]);

  const handleNavigate = (
    tab: AppTab,
    options?: { chapterId?: ChapterId; theoryMode?: 'lessons' | 'mindmap' }
  ) => {
    if (options?.chapterId) {
      setSelectedChapter(options.chapterId);
    }
    if (options?.theoryMode) {
      setTheoryMode(options.theoryMode);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompleteLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const toggleMasteredFlashcard = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredFlashcardIds.includes(cardId);
      return {
        ...prev,
        masteredFlashcardIds: exists
          ? prev.masteredFlashcardIds.filter((id) => id !== cardId)
          : [...prev.masteredFlashcardIds, cardId],
      };
    });
  };

  const resetMasteredFlashcards = () => {
    setProgress((prev) => ({ ...prev, masteredFlashcardIds: [] }));
  };

  const recordExamAttempt = (attempt: ExamAttemptRecord) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory].slice(0, 20),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar activeTab={activeTab} onSelectTab={(tab) => handleNavigate(tab)} />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'overview' && (
          <OverviewSection progress={progress} onNavigate={handleNavigate} />
        )}

        {activeTab === 'theory' && (
          <TheoryAndMindmapView
            selectedChapter={selectedChapter}
            onSelectChapter={setSelectedChapter}
            mode={theoryMode}
            onChangeMode={setTheoryMode}
            completedLessonIds={progress.completedLessonIds}
            onToggleCompleteLesson={toggleCompleteLesson}
          />
        )}

        {activeTab === 'simulations' && <SimulationsView />}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            masteredIds={progress.masteredFlashcardIds}
            onToggleMastered={toggleMasteredFlashcard}
            onResetMastered={resetMasteredFlashcards}
          />
        )}

        {activeTab === 'exam' && (
          <ExamView
            examHistory={progress.examHistory}
            onRecordAttempt={recordExamAttempt}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Hóa học 12 · Sách Kết nối tri thức với cuộc sống · Phạm vi ôn thi Học kì I (Chương 1 – 4 & Bài 15)</span>
          <span>Dữ liệu tiến độ học tập được lưu cục bộ trên trình duyệt của bạn</span>
        </div>
      </footer>
    </div>
  );
}
