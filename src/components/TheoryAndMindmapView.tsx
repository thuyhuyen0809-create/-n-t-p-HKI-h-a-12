import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  GitBranch,
  Search,
} from 'lucide-react';
import { CHAPTERS, LESSON_NOTES } from '../data/curriculum';
import { CHAPTER_MINDMAPS, MindmapNode, mindmapNodeToText } from '../data/mindmaps';
import { ChapterId } from '../types/chemistry';
import { downloadStandaloneHtml } from '../utils/exportHtml';

interface TheoryAndMindmapViewProps {
  selectedChapter: ChapterId | 'all';
  onSelectChapter: (chapter: ChapterId | 'all') => void;
  mode: 'lessons' | 'mindmap';
  onChangeMode: (mode: 'lessons' | 'mindmap') => void;
  completedLessonIds: string[];
  onToggleCompleteLesson: (lessonId: string) => void;
}

function MindmapBranch({
  node,
  depth = 0,
  expandedIds,
  onToggle,
}: {
  node: MindmapNode;
  depth?: number;
  expandedIds: Set<string>;
  onToggle: (id: string) => void;
}) {
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isExpanded = expandedIds.has(node.id);

  return (
    <div className={depth > 0 ? 'pl-5 sm:pl-6 border-l border-slate-200 ml-2.5' : ''}>
      <div className="py-1.5 flex items-start gap-2">
        {hasChildren ? (
          <button
            type="button"
            onClick={() => onToggle(node.id)}
            className="mt-0.5 w-6 h-6 inline-flex items-center justify-center rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 shrink-0 cursor-pointer"
            aria-label={isExpanded ? 'Thu gọn nhánh' : 'Mở rộng nhánh'}
          >
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        ) : (
          <span className="mt-2.5 w-3 h-px bg-slate-300 shrink-0" aria-hidden="true" />
        )}

        <span
          className={
            depth === 0
              ? 'font-display text-base sm:text-lg font-bold text-slate-900'
              : depth === 1
                ? 'text-sm sm:text-base font-semibold text-sky-900'
                : depth === 2
                  ? 'text-sm font-medium text-slate-800'
                  : 'text-sm text-slate-600 leading-relaxed'
          }
        >
          {node.label}
        </span>
      </div>

      {hasChildren && isExpanded && (
        <div className="space-y-0.5">
          {node.children!.map((child) => (
            <MindmapBranch
              key={child.id}
              node={child}
              depth={depth + 1}
              expandedIds={expandedIds}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function collectAllNodeIds(node: MindmapNode): string[] {
  const ids = [node.id];
  for (const child of node.children ?? []) {
    ids.push(...collectAllNodeIds(child));
  }
  return ids;
}

export function TheoryAndMindmapView({
  selectedChapter,
  onSelectChapter,
  mode,
  onChangeMode,
  completedLessonIds,
  onToggleCompleteLesson,
}: TheoryAndMindmapViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportedId, setExportedId] = useState<string | null>(null);
  const [textViewMode, setTextViewMode] = useState<'tree' | 'plain'>('tree');

  const allMindmapNodeIds = useMemo(() => {
    const ids = new Set<string>();
    CHAPTER_MINDMAPS.forEach((m) => collectAllNodeIds(m.root).forEach((id) => ids.add(id)));
    return ids;
  }, []);

  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => allMindmapNodeIds);

  const toggleNode = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedIds(new Set(allMindmapNodeIds));
  const collapseToMain = () => {
    const topIds = new Set<string>();
    CHAPTER_MINDMAPS.forEach((m) => {
      topIds.add(m.root.id);
      (m.root.children ?? []).forEach((c) => topIds.add(c.id));
    });
    setExpandedIds(topIds);
  };

  const handleCopyMindmap = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleExportHtml = (targetChapter: ChapterId | 'all') => {
    downloadStandaloneHtml(targetChapter);
    setExportedId(targetChapter);
    setTimeout(() => setExportedId(null), 2000);
  };

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LESSON_NOTES.filter((lesson) => {
      if (selectedChapter !== 'all' && lesson.chapterId !== selectedChapter) return false;
      if (!q) return true;
      const haystack = [
        lesson.title,
        lesson.lessonNumber,
        ...lesson.coreConcepts,
        ...lesson.keyReactions.map((r) => `${r.label} ${r.equation}`),
        ...(lesson.formulas?.map((f) => `${f.name} ${f.formula}`) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedChapter, searchQuery]);

  const filteredMindmaps = useMemo(() => {
    if (selectedChapter === 'all') return CHAPTER_MINDMAPS;
    return CHAPTER_MINDMAPS.filter((m) => m.chapterId === selectedChapter);
  }, [selectedChapter]);

  return (
    <div className="space-y-8">
      {/* Header & Workspace Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Kiến thức trọng tâm Học kì I
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Chuyển đổi giữa Sơ đồ tư duy văn bản (trực quan, sao chép được) và Chi tiết từng bài học.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => onChangeMode('mindmap')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'mindmap'
                  ? 'bg-white text-sky-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GitBranch className="w-4 h-4" />
              Sơ đồ tư duy văn bản
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('lessons')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'lessons'
                  ? 'bg-white text-sky-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Chi tiết từng bài
            </button>
          </div>
        </div>

        {/* Chapter Filter + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectChapter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedChapter === 'all'
                  ? 'bg-sky-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tất cả (5 phần)
            </button>
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedChapter === ch.id
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ch.shortLabel}
              </button>
            ))}
          </div>

          {mode === 'lessons' ? (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm ester, glucose, amino acid..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
                />
              </div>
              <button
                type="button"
                onClick={() => handleExportHtml(selectedChapter)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {exportedId === selectedChapter ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                {exportedId === selectedChapter ? 'Đã tải .html' : 'Xuất file .html'}
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-md">
                <button
                  type="button"
                  onClick={() => setTextViewMode('tree')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    textViewMode === 'tree' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Cây tương tác
                </button>
                <button
                  type="button"
                  onClick={() => setTextViewMode('plain')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    textViewMode === 'plain' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Văn bản thuần (ASCII)
                </button>
              </div>
              {textViewMode === 'tree' && (
                <>
                  <button
                    type="button"
                    onClick={expandAll}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                  >
                    Mở hết
                  </button>
                  <button
                    type="button"
                    onClick={collapseToMain}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                  >
                    Thu gọn ý phụ
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() =>
                  handleCopyMindmap(
                    'all',
                    filteredMindmaps.map((m) => mindmapNodeToText(m.root)).join('\n\n')
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-md cursor-pointer"
              >
                {copiedId === 'all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedId === 'all' ? 'Đã sao chép' : 'Sao chép toàn bộ'}
              </button>
              <button
                type="button"
                onClick={() => handleExportHtml(selectedChapter)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                {exportedId === selectedChapter ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                {exportedId === selectedChapter ? 'Đã tải .html' : 'Xuất file .html'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MINDMAP MODE */}
      {mode === 'mindmap' && (
        <div className="space-y-6">
          {filteredMindmaps.map((mindmap) => {
            const plainText = mindmapNodeToText(mindmap.root);
            return (
              <section
                key={mindmap.chapterId}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">Sơ đồ tư duy tóm tắt trọng tâm</p>
                    <h2 className="font-display text-xl font-bold text-slate-900">{mindmap.title}</h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => handleCopyMindmap(mindmap.chapterId, plainText)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      {copiedId === mindmap.chapterId ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedId === mindmap.chapterId ? 'Đã sao chép' : 'Sao chép sơ đồ'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExportHtml(mindmap.chapterId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer"
                    >
                      {exportedId === mindmap.chapterId ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      {exportedId === mindmap.chapterId ? 'Đã tải .html' : 'Tải .html'}
                    </button>
                  </div>
                </div>

                {textViewMode === 'tree' ? (
                  <MindmapBranch
                    node={mindmap.root}
                    expandedIds={expandedIds}
                    onToggle={toggleNode}
                  />
                ) : (
                  <pre className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto leading-relaxed whitespace-pre">
                    {plainText}
                  </pre>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* DETAILED LESSONS MODE */}
      {mode === 'lessons' && (
        <div className="space-y-6">
          {filteredLessons.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-base font-medium text-slate-700">
                Không tìm thấy nội dung phù hợp với "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSelectChapter('all');
                }}
                className="mt-3 text-sm font-semibold text-sky-700 hover:underline cursor-pointer"
              >
                Xóa bộ lọc để xem tất cả bài học
              </button>
            </div>
          ) : (
            filteredLessons.map((lesson) => {
              const chapterMeta = CHAPTERS.find((c) => c.id === lesson.chapterId);
              const isDone = completedLessonIds.includes(lesson.id);

              return (
                <article
                  key={lesson.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
                >
                  {/* Lesson Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500">
                        {chapterMeta?.shortLabel} · {lesson.lessonNumber} · Thời lượng ôn ~{lesson.durationMinutes} phút
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        {lesson.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleCompleteLesson(lesson.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      {isDone ? 'Đã ôn xong' : 'Đánh dấu đã ôn'}
                    </button>
                  </div>

                  {/* Core Concepts */}
                  <div className="space-y-2.5">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Kiến thức cốt lõi
                    </h3>
                    <ul className="space-y-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed list-disc pl-5">
                      {lesson.coreConcepts.map((concept, idx) => (
                        <li key={idx}>{concept}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Formulas Grid if any */}
                  {lesson.formulas && lesson.formulas.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        Công thức & Phân tử khối cần nhớ
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {lesson.formulas.map((item) => (
                          <div
                            key={item.name}
                            className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-slate-900">{item.name}</span>
                              {item.molarMass && (
                                <span className="font-mono tabular-nums text-xs text-sky-700 font-medium">
                                  {item.molarMass}
                                </span>
                              )}
                            </div>
                            <p className="font-mono text-xs sm:text-sm font-semibold text-slate-800">
                              {item.formula}
                            </p>
                            <p className="text-xs text-slate-500">{item.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Reactions */}
                  <div className="space-y-3">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Phương trình hóa học tiêu biểu
                    </h3>
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                      {lesson.keyReactions.map((rxn, idx) => (
                        <div key={idx} className="p-4 bg-white space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-semibold text-slate-800">{rxn.label}</span>
                            {rxn.condition && <span>Điều kiện: {rxn.condition}</span>}
                          </div>
                          <p className="font-mono text-xs sm:text-sm text-sky-900 bg-slate-50 px-3 py-2 rounded border border-slate-200 overflow-x-auto">
                            {rxn.equation}
                          </p>
                          {rxn.note && <p className="text-xs text-slate-600">{rxn.note}</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Comparison Table */}
                  {lesson.comparisonTable && (
                    <div className="space-y-3">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {lesson.comparisonTable.title}
                      </h3>
                      <div className="overflow-x-auto border border-slate-200 rounded-lg">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              {lesson.comparisonTable.headers.map((header) => (
                                <th key={header} className="px-4 py-3 font-semibold text-slate-800 text-xs sm:text-sm">
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {lesson.comparisonTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="bg-white">
                                <td className="px-4 py-3 font-medium text-slate-900 text-xs sm:text-sm">
                                  {row.criterion}
                                </td>
                                {row.values.map((val, vIdx) => (
                                  <td key={vIdx} className="px-4 py-3 text-slate-700 text-xs sm:text-sm tabular-nums">
                                    {val}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Exam Traps */}
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 space-y-2">
                    <div className="flex items-center gap-2 text-amber-900 font-semibold text-sm">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      Lưu ý bẫy đề thi thường gặp
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-amber-950 list-disc pl-5">
                      {lesson.examTraps.map((trap, idx) => (
                        <li key={idx}>{trap}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
