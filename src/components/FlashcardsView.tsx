import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCw, Shuffle } from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import { ChapterId, FlashcardItem } from '../types/chemistry';

interface FlashcardsViewProps {
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onResetMastered: () => void;
}

export function FlashcardsView({
  masteredIds,
  onToggleMastered,
  onResetMastered,
}: FlashcardsViewProps) {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState<boolean>(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const deck: FlashcardItem[] = useMemo(() => {
    let items = FLASHCARDS.filter((card) => {
      if (chapterFilter !== 'all' && card.chapterId !== chapterFilter) return false;
      if (onlyUnmastered && masteredIds.includes(card.id)) return false;
      return true;
    });

    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, idx) => [id, idx]));
      items = [...items].sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
    }
    return items;
  }, [chapterFilter, onlyUnmastered, masteredIds, shuffledOrder]);

  const safeIndex = deck.length === 0 ? 0 : Math.min(currentIndex, deck.length - 1);
  const currentCard = deck[safeIndex];

  const handleSelectFilter = (nextChapter: ChapterId | 'all') => {
    setChapterFilter(nextChapter);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleShuffle = () => {
    const ids = [...FLASHCARDS.map((f) => f.id)].sort(() => Math.random() - 0.5);
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const goPrev = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  };

  const chapterMasteredCount = FLASHCARDS.filter(
    (c) => (chapterFilter === 'all' || c.chapterId === chapterFilter) && masteredIds.includes(c.id)
  ).length;
  const chapterTotalCount = FLASHCARDS.filter(
    (c) => chapterFilter === 'all' || c.chapterId === chapterFilter
  ).length;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Thẻ ghi nhớ công thức & Phản ứng
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Bấm vào thẻ để lật xem đáp án. Đã thuộc{' '}
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {chapterMasteredCount}/{chapterTotalCount}
              </span>{' '}
              thẻ trong mục này.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Trộn thẻ
            </button>
            <button
              type="button"
              onClick={() => {
                setOnlyUnmastered((v) => !v);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                onlyUnmastered
                  ? 'bg-sky-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {onlyUnmastered ? 'Đang lọc: Chưa thuộc' : 'Chỉ xem thẻ chưa thuộc'}
            </button>
            {masteredIds.length > 0 && (
              <button
                type="button"
                onClick={onResetMastered}
                className="px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Đặt lại tiến độ
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleSelectFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-sky-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tất cả ({FLASHCARDS.length})
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleSelectFilter(ch.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                chapterFilter === ch.id
                  ? 'bg-sky-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {ch.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Flashcard Stage */}
      {!currentCard ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h2 className="font-display text-xl font-bold text-slate-900">
            Bạn đã thuộc hết các thẻ trong bộ lọc này!
          </h2>
          <p className="text-sm text-slate-600">
            Tắt bộ lọc "Chỉ xem thẻ chưa thuộc" hoặc chọn chương khác để tiếp tục ôn tập.
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="mt-2 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
          >
            Xem lại toàn bộ thẻ
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Card Progress Bar */}
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              {CHAPTERS.find((c) => c.id === currentCard.chapterId)?.shortLabel} · {currentCard.category}
            </span>
            <span className="font-mono tabular-nums font-semibold">
              Thẻ {safeIndex + 1} / {deck.length}
            </span>
          </div>

          {/* Interactive Flip Card */}
          <div className="perspective-1000">
            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 rounded-xl cursor-pointer"
              aria-label="Lật thẻ ghi nhớ"
            >
              <div
                className={`relative w-full min-h-[300px] sm:min-h-[320px] transition-transform duration-300 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-xl p-6 sm:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Câu hỏi · Mặt trước</span>
                    <span className="inline-flex items-center gap-1 text-sky-700 font-medium">
                      <RotateCw className="w-3.5 h-3.5" />
                      Bấm để xem đáp án
                    </span>
                  </div>

                  <div className="my-auto py-4">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug text-balance">
                      {currentCard.front}
                    </h2>
                  </div>

                  <div className="text-xs text-slate-400">
                    {masteredIds.includes(currentCard.id)
                      ? 'Trạng thái: Đã đánh dấu thuộc'
                      : 'Trạng thái: Đang ôn tập'}
                  </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 text-white border border-slate-800 rounded-xl p-6 sm:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Đáp án · Mặt sau</span>
                    <span className="inline-flex items-center gap-1 text-sky-400 font-medium">
                      <RotateCw className="w-3.5 h-3.5" />
                      Bấm để lật lại
                    </span>
                  </div>

                  <div className="my-auto py-4 space-y-3">
                    <p className="text-base sm:text-lg font-medium text-white leading-relaxed whitespace-pre-line">
                      {currentCard.back}
                    </p>
                    {currentCard.equation && (
                      <p className="font-mono text-xs sm:text-sm text-sky-300 bg-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-700">
                        {currentCard.equation}
                      </p>
                    )}
                    {currentCard.tip && (
                      <p className="text-xs sm:text-sm text-amber-300">Ghi chú: {currentCard.tip}</p>
                    )}
                  </div>

                  <div className="text-xs text-slate-400">
                    {CHAPTERS.find((c) => c.id === currentCard.chapterId)?.title}
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Trước
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                Sau
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onToggleMastered(currentCard.id);
                if (!masteredIds.includes(currentCard.id)) {
                  goNext();
                }
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                masteredIds.includes(currentCard.id)
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-sky-700 text-white hover:bg-sky-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {masteredIds.includes(currentCard.id) ? 'Đã thuộc (Bấm để bỏ)' : 'Đánh dấu đã thuộc'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
