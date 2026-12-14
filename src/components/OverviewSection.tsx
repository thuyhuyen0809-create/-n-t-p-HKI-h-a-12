import { useState } from 'react';
import { ArrowRight, BookOpen, Check, CheckCircle2, Download, FlaskConical, Layers, ClipboardCheck } from 'lucide-react';
import { CHAPTERS, LESSON_NOTES } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import { MCQ_QUESTIONS, SHORT_ANSWER_QUESTIONS, TRUE_FALSE_QUESTIONS } from '../data/questions';
import { AppTab, ChapterId, StudyProgress } from '../types/chemistry';
import { downloadStandaloneHtml } from '../utils/exportHtml';
import heroLabImage from '../assets/images/hero_chemistry_lab_1797217147286.jpg';

interface OverviewSectionProps {
  progress: StudyProgress;
  onNavigate: (tab: AppTab, options?: { chapterId?: ChapterId; theoryMode?: 'lessons' | 'mindmap' }) => void;
}

export function OverviewSection({ progress, onNavigate }: OverviewSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [exportedAll, setExportedAll] = useState(false);

  const totalLessons = LESSON_NOTES.length;
  const completedLessons = progress.completedLessonIds.length;
  const totalFlashcards = FLASHCARDS.length;
  const masteredFlashcards = progress.masteredFlashcardIds.length;
  const totalQuestions =
    MCQ_QUESTIONS.length + TRUE_FALSE_QUESTIONS.length + SHORT_ANSWER_QUESTIONS.length;
  const latestAttempt = progress.examHistory[0];

  return (
    <div className="space-y-12">
      {/* 2-Column Balanced Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-sky-700 tracking-normal">
              Hóa học 12 · Bộ sách Kết nối tri thức với cuộc sống · Học kì I
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight text-balance">
              Hệ thống ôn tập trọng tâm Chương 1 đến Chương 4 và Bài 15
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-[60ch]">
              Tổng hợp đầy đủ lí thuyết cô đọng, sơ đồ tư duy văn bản dễ ghi nhớ, mô phỏng thí nghiệm
              Pin Galvani và điện di trực quan cùng ngân hàng câu hỏi 3 phần chuẩn cấu trúc thi mới.
            </p>
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('theory', { theoryMode: 'mindmap' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Xem sơ đồ tư duy
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
            >
              Làm đề thi thử HK1
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[260px] flex flex-col">
          {!imgError ? (
            <div className="relative flex-1 min-h-[240px]">
              <img
                src={heroLabImage}
                alt="Minh họa bộ thí nghiệm pin điện hóa Zn-Cu và bình tam giác dung dịch Hóa học 12"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-sky-50 text-center">
              <FlaskConical className="w-12 h-12 text-sky-700 mb-3" />
              <p className="font-display font-semibold text-slate-800">
                Phòng thí nghiệm Hóa học 12 · Pin Galvani Zn–Cu (E° = 1,10 V)
              </p>
            </div>
          )}
          <div className="px-4 py-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Minh họa pin điện hóa Zn–Cu và dung dịch điện li chuẩn 1 M</span>
            <span className="font-mono tabular-nums text-slate-700">E° = 1,10 V</span>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Progress & Scope Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Tiến độ bài học</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {completedLessons} / {totalLessons}
            </p>
            <p className="mt-1 text-xs text-slate-600">bài đã đánh dấu hoàn thành</p>
          </div>
          <BookOpen className="w-5 h-5 text-sky-700 shrink-0" />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Thẻ ghi nhớ</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {masteredFlashcards} / {totalFlashcards}
            </p>
            <p className="mt-1 text-xs text-slate-600">thẻ kiến thức đã thuộc</p>
          </div>
          <Layers className="w-5 h-5 text-sky-700 shrink-0" />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Ngân hàng đề thi</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {totalQuestions} câu
            </p>
            <p className="mt-1 text-xs text-slate-600">3 dạng: TN · Đúng/Sai · Trả lời ngắn</p>
          </div>
          <ClipboardCheck className="w-5 h-5 text-sky-700 shrink-0" />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Điểm thi thử gần nhất</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {latestAttempt ? `${latestAttempt.score.toFixed(2)} / ${latestAttempt.maxScore}` : 'Chưa thi'}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {latestAttempt ? latestAttempt.modeLabel : 'Bấm Thi thử ngay để kiểm tra'}
            </p>
          </div>
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
        </div>
      </section>

      {/* Curriculum Roadmap Section */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Lộ trình 5 chuyên đề trọng tâm Học kì I
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Bám sát sách giáo khoa Hóa học 12 Kết nối tri thức từ Chương 1 đến Chương 4 và Bài 15.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => {
                downloadStandaloneHtml('all');
                setExportedAll(true);
                setTimeout(() => setExportedAll(false), 2000);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {exportedAll ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Download className="w-3.5 h-3.5" />}
              {exportedAll ? 'Đã tải file .html' : 'Xuất tài liệu .html'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('simulations')}
              className="text-sm font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mở phòng mô phỏng tương tác →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHAPTERS.map((chapter) => {
            const chapterLessons = LESSON_NOTES.filter((l) => l.chapterId === chapter.id);
            const doneCount = chapterLessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;

            return (
              <article
                key={chapter.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {chapter.shortLabel} · {chapter.lessonsRange}
                    </span>
                    <span className="font-mono tabular-nums text-slate-700">
                      {chapter.examWeight}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {chapter.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">{chapter.subtitle}</p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{chapter.summary}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Tiến độ chuyên đề</span>
                    <span className="font-mono tabular-nums font-medium">
                      {doneCount}/{chapterLessons.length} bài
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('theory', { chapterId: chapter.id, theoryMode: 'lessons' })
                      }
                      className="flex-1 px-3 py-2 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Ôn chi tiết
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('theory', { chapterId: chapter.id, theoryMode: 'mindmap' })
                      }
                      className="flex-1 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Sơ đồ tư duy
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
