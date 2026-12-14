import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { MCQ_QUESTIONS, SHORT_ANSWER_QUESTIONS, TRUE_FALSE_QUESTIONS } from '../data/questions';
import {
  ChapterId,
  ExamAttemptRecord,
  McqQuestion,
  ShortAnswerQuestion,
  TrueFalseQuestion,
} from '../types/chemistry';

interface ExamViewProps {
  examHistory: ExamAttemptRecord[];
  onRecordAttempt: (attempt: ExamAttemptRecord) => void;
}

type ExamScope = 'mock_hk1' | ChapterId;

const TF_SCORE_MAP: Record<number, number> = {
  0: 0,
  1: 0.1,
  2: 0.25,
  3: 0.5,
  4: 1.0,
};

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function normalizeNumericInput(val: string): string {
  return val.trim().replace(',', '.').replace(/\s+/g, '');
}

export function ExamView({ examHistory, onRecordAttempt }: ExamViewProps) {
  const [scope, setScope] = useState<ExamScope>('mock_hk1');
  const [started, setStarted] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Answers state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, Record<'a' | 'b' | 'c' | 'd', boolean>>>({});
  const [saAnswers, setSaAnswers] = useState<Record<string, string>>({});

  // Build active question set based on scope
  const activeQuestions = useMemo(() => {
    if (scope === 'mock_hk1') {
      // Balanced Semester 1 exam: 12 MCQ + 4 TF + 6 Short Answer = 10.0 pts scale
      const mcqs: McqQuestion[] = [
        ...MCQ_QUESTIONS.filter((q) => q.chapterId === 'ch1').slice(0, 3),
        ...MCQ_QUESTIONS.filter((q) => q.chapterId === 'ch2').slice(0, 3),
        ...MCQ_QUESTIONS.filter((q) => q.chapterId === 'ch3').slice(0, 3),
        ...MCQ_QUESTIONS.filter((q) => q.chapterId === 'ch4').slice(0, 2),
        ...MCQ_QUESTIONS.filter((q) => q.chapterId === 'ch5_b15').slice(0, 1),
      ];
      const tfs: TrueFalseQuestion[] = [
        TRUE_FALSE_QUESTIONS[0],
        TRUE_FALSE_QUESTIONS[1],
        TRUE_FALSE_QUESTIONS[2],
        TRUE_FALSE_QUESTIONS[5],
      ];
      const sas: ShortAnswerQuestion[] = [
        SHORT_ANSWER_QUESTIONS[0],
        SHORT_ANSWER_QUESTIONS[2],
        SHORT_ANSWER_QUESTIONS[3],
        SHORT_ANSWER_QUESTIONS[5],
        SHORT_ANSWER_QUESTIONS[6],
        SHORT_ANSWER_QUESTIONS[7],
      ];
      return { mcqs, tfs, sas };
    }

    return {
      mcqs: MCQ_QUESTIONS.filter((q) => q.chapterId === scope),
      tfs: TRUE_FALSE_QUESTIONS.filter((q) => q.chapterId === scope),
      sas: SHORT_ANSWER_QUESTIONS.filter((q) => q.chapterId === scope),
    };
  }, [scope]);

  // Timer when exam is active
  useEffect(() => {
    if (!started || submitted) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  const startExam = (selectedScope: ExamScope) => {
    setScope(selectedScope);
    setMcqAnswers({});
    setTfAnswers({});
    setSaAnswers({});
    setElapsedSeconds(0);
    setSubmitted(false);
    setStarted(true);
  };

  // Compute score
  const evaluation = useMemo(() => {
    const part1PointsPerQ = scope === 'mock_hk1' ? 0.25 : 0.5;
    const part3PointsPerQ = scope === 'mock_hk1' ? 0.5 : 1.0;

    let part1Correct = 0;
    activeQuestions.mcqs.forEach((q) => {
      if (mcqAnswers[q.id] === q.correctIndex) part1Correct += 1;
    });
    const part1Score = part1Correct * part1PointsPerQ;
    const part1Max = activeQuestions.mcqs.length * part1PointsPerQ;

    let part2Score = 0;
    const tfDetails: Record<string, { correctCount: number; earned: number }> = {};
    activeQuestions.tfs.forEach((q) => {
      const userMap = tfAnswers[q.id] ?? {};
      let correctCount = 0;
      q.statements.forEach((st) => {
        if (userMap[st.key] === st.isTrue) correctCount += 1;
      });
      const earned = TF_SCORE_MAP[correctCount] ?? 0;
      part2Score += earned;
      tfDetails[q.id] = { correctCount, earned };
    });
    const part2Max = activeQuestions.tfs.length * 1.0;

    let part3Correct = 0;
    activeQuestions.sas.forEach((q) => {
      const normalized = normalizeNumericInput(saAnswers[q.id] ?? '');
      const valid = q.acceptedAnswers.some((ans) => normalizeNumericInput(ans) === normalized);
      if (valid) part3Correct += 1;
    });
    const part3Score = part3Correct * part3PointsPerQ;
    const part3Max = activeQuestions.sas.length * part3PointsPerQ;

    const totalScore = Number((part1Score + part2Score + part3Score).toFixed(2));
    const maxScore = Number((part1Max + part2Max + part3Max).toFixed(2));

    return {
      part1Correct,
      part1Score,
      part1Max,
      part2Score,
      part2Max,
      tfDetails,
      part3Correct,
      part3Score,
      part3Max,
      totalScore,
      maxScore,
    };
  }, [activeQuestions, mcqAnswers, tfAnswers, saAnswers, scope]);

  const handleSubmit = () => {
    setSubmitted(true);
    const label =
      scope === 'mock_hk1'
        ? 'Đề thi thử HK1 chuẩn 3 phần'
        : `Luyện tập ${CHAPTERS.find((c) => c.id === scope)?.shortLabel ?? ''}`;
    onRecordAttempt({
      id: `attempt-${Date.now()}`,
      dateIso: new Date().toISOString(),
      modeLabel: label,
      score: evaluation.totalScore,
      maxScore: evaluation.maxScore,
      durationSeconds: elapsedSeconds,
      part1Correct: evaluation.part1Correct,
      part1Total: activeQuestions.mcqs.length,
      part2Score: evaluation.part2Score,
      part2Max: evaluation.part2Max,
      part3Correct: evaluation.part3Correct,
      part3Total: activeQuestions.sas.length,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!started) {
    return (
      <div className="space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Kiểm tra & Đề thi thử Học kì I (Cấu trúc 2025)
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Bao gồm đầy đủ 3 phần theo định dạng đề thi mới của Bộ GD&ĐT: Trắc nghiệm nhiều lựa
              chọn (Phần I), Trắc nghiệm Đúng/Sai 4 ý chấm điểm lũy tiến (Phần II) và Trắc nghiệm
              trả lời ngắn (Phần III).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {/* Primary Mock Exam Card */}
            <div className="md:col-span-2 lg:col-span-3 p-6 bg-slate-900 text-white rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-sky-400 font-semibold">Khuyên dùng trước kì thi</p>
                <h2 className="font-display text-xl font-bold">
                  Đề thi thử Học kì I tổng hợp (Thang điểm 10,0)
                </h2>
                <p className="text-sm text-slate-300">
                  12 câu Phần I (3,0đ) · 4 câu Phần II Đúng/Sai (4,0đ) · 6 câu Phần III Trả lời ngắn (3,0đ)
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam('mock_hk1')}
                className="px-5 py-3 text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Bắt đầu làm đề tổng hợp
              </button>
            </div>

            {/* Per-chapter practice cards */}
            {CHAPTERS.map((ch) => {
              const cMcq = MCQ_QUESTIONS.filter((q) => q.chapterId === ch.id).length;
              const cTf = TRUE_FALSE_QUESTIONS.filter((q) => q.chapterId === ch.id).length;
              const cSa = SHORT_ANSWER_QUESTIONS.filter((q) => q.chapterId === ch.id).length;
              return (
                <div
                  key={ch.id}
                  className="p-5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500">{ch.shortLabel} · {ch.lessonsRange}</p>
                    <h3 className="font-display text-base font-bold text-slate-900 mt-1">{ch.title}</h3>
                    <p className="text-xs text-slate-600 mt-2 font-mono tabular-nums">
                      {cMcq} TN · {cTf} Đúng/Sai · {cSa} Trả lời ngắn
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(ch.id)}
                    className="w-full py-2 text-xs font-semibold text-sky-700 bg-white border border-slate-200 hover:bg-sky-50 rounded-lg cursor-pointer"
                  >
                    Luyện chuyên đề này
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Exam History */}
        {examHistory.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">Lịch sử làm bài gần đây</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Bài thi</th>
                    <th className="py-2.5 px-4 font-semibold">Điểm số</th>
                    <th className="py-2.5 px-4 font-semibold">Chi tiết 3 phần</th>
                    <th className="py-2.5 pl-4 font-semibold">Thời gian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {examHistory.slice(0, 6).map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-4 font-medium text-slate-900">{item.modeLabel}</td>
                      <td className="py-3 px-4 font-mono tabular-nums font-bold text-sky-700">
                        {item.score.toFixed(2)} / {item.maxScore}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 font-mono tabular-nums">
                        P1: {item.part1Correct}/{item.part1Total} · P2: {item.part2Score.toFixed(2)}/{item.part2Max}đ · P3: {item.part3Correct}/{item.part3Total}
                      </td>
                      <td className="py-3 pl-4 font-mono tabular-nums text-xs text-slate-500">
                        {formatDuration(item.durationSeconds)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Exam Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500">
            {scope === 'mock_hk1'
              ? 'Đề thi thử Học kì I · Chuẩn 3 phần'
              : `Luyện tập ${CHAPTERS.find((c) => c.id === scope)?.title}`}
          </p>
          <h1 className="font-display text-xl font-bold text-slate-900">
            {submitted
              ? `Kết quả: ${evaluation.totalScore.toFixed(2)} / ${evaluation.maxScore} điểm`
              : 'Đang làm bài kiểm tra'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 rounded-lg font-mono tabular-nums text-sm font-semibold text-slate-800">
            <Clock className="w-4 h-4 text-slate-600" />
            {formatDuration(elapsedSeconds)}
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
            >
              Nộp bài & Chấm điểm
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStarted(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Chọn đề khác
            </button>
          )}
        </div>
      </div>

      {/* Score Breakdown Summary after submission */}
      {submitted && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900 text-white rounded-xl p-5">
            <p className="text-xs text-slate-400">Tổng điểm đạt được</p>
            <p className="mt-1 font-display text-3xl font-bold tabular-nums text-sky-400">
              {evaluation.totalScore.toFixed(2)} / {evaluation.maxScore}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500">Phần I (Nhiều lựa chọn)</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
              {evaluation.part1Score.toFixed(2)} / {evaluation.part1Max.toFixed(2)}đ
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Đúng {evaluation.part1Correct}/{activeQuestions.mcqs.length} câu
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500">Phần II (Đúng / Sai)</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
              {evaluation.part2Score.toFixed(2)} / {evaluation.part2Max.toFixed(2)}đ
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Chấm lũy tiến theo số ý đúng</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs text-slate-500">Phần III (Trả lời ngắn)</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
              {evaluation.part3Score.toFixed(2)} / {evaluation.part3Max.toFixed(2)}đ
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Đúng {evaluation.part3Correct}/{activeQuestions.sas.length} câu
            </p>
          </div>
        </div>
      )}

      {/* PART I: MCQ */}
      {activeQuestions.mcqs.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
            Phần I. Câu trắc nghiệm nhiều phương án lựa chọn
          </h2>

          <div className="space-y-4">
            {activeQuestions.mcqs.map((q, idx) => {
              const userChoice = mcqAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      <span className="font-mono text-sky-700 mr-2">Câu {idx + 1}.</span>
                      {q.prompt}
                    </p>
                    <span className="text-xs text-slate-500 shrink-0">{q.level}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const letter = ['A', 'B', 'C', 'D'][optIdx];
                      const selected = userChoice === optIdx;
                      let stateStyle =
                        'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

                      if (!submitted && selected) {
                        stateStyle = 'bg-sky-50 border-sky-600 text-sky-950 font-semibold';
                      } else if (submitted) {
                        if (optIdx === q.correctIndex) {
                          stateStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                        } else if (selected && optIdx !== q.correctIndex) {
                          stateStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                        } else {
                          stateStyle = 'bg-white border-slate-200 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={letter}
                          type="button"
                          disabled={submitted}
                          onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-left text-sm transition-colors ${stateStyle} ${
                            submitted ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span className="font-mono font-bold shrink-0">{letter}.</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      className={`p-3.5 rounded-lg border text-xs sm:text-sm space-y-1 ${
                        isCorrect
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50/70 border-amber-200 text-amber-950'
                      }`}
                    >
                      <p className="font-semibold flex items-center gap-1.5">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600" />
                        )}
                        {isCorrect
                          ? 'Chính xác'
                          : `Đáp án đúng: ${['A', 'B', 'C', 'D'][q.correctIndex]}`}
                      </p>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* PART II: TRUE / FALSE */}
      {activeQuestions.tfs.length > 0 && (
        <section className="space-y-4">
          <div className="border-b border-slate-200 pb-2">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Phần II. Câu trắc nghiệm đúng sai
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Trong mỗi ý a, b, c, d ở mỗi câu, chọn Đúng hoặc Sai (1 ý đúng: 0,1đ · 2 ý: 0,25đ · 3 ý: 0,5đ · 4 ý: 1,0đ).
            </p>
          </div>

          <div className="space-y-4">
            {activeQuestions.tfs.map((q, idx) => {
              const userMap = tfAnswers[q.id] ?? {};
              const detail = evaluation.tfDetails[q.id];

              return (
                <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      <span className="font-mono text-sky-700 mr-2">Câu {idx + 1}.</span>
                      {q.stem}
                    </p>
                    {submitted && detail && (
                      <span className="font-mono tabular-nums text-xs font-bold text-sky-700 shrink-0">
                        +{detail.earned.toFixed(2)}đ ({detail.correctCount}/4 ý)
                      </span>
                    )}
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                    {q.statements.map((st) => {
                      const val = userMap[st.key];
                      const isCorrect = val === st.isTrue;

                      return (
                        <div key={st.key} className="p-3.5 bg-white space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-sm text-slate-800 flex-1">
                              <span className="font-mono font-bold text-slate-900 mr-2">{st.key})</span>
                              {st.text}
                            </p>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setTfAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: { ...(prev[q.id] ?? {}), [st.key]: true },
                                  }))
                                }
                                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                                  val === true
                                    ? 'bg-sky-700 border-sky-700 text-white'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
                              >
                                Đúng
                              </button>
                              <button
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setTfAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: { ...(prev[q.id] ?? {}), [st.key]: false },
                                  }))
                                }
                                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                                  val === false
                                    ? 'bg-sky-700 border-sky-700 text-white'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
                              >
                                Sai
                              </button>
                            </div>
                          </div>

                          {submitted && (
                            <p
                              className={`text-xs px-3 py-2 rounded ${
                                isCorrect
                                  ? 'bg-emerald-50 text-emerald-900'
                                  : 'bg-amber-50 text-amber-900'
                              }`}
                            >
                              <span className="font-semibold">
                                {isCorrect ? 'Đúng' : 'Chưa đúng'} — Đáp án là {st.isTrue ? 'Đúng' : 'Sai'}:
                              </span>{' '}
                              {st.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* PART III: SHORT ANSWER */}
      {activeQuestions.sas.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
            Phần III. Câu trắc nghiệm trả lời ngắn
          </h2>

          <div className="space-y-4">
            {activeQuestions.sas.map((q, idx) => {
              const raw = saAnswers[q.id] ?? '';
              const isCorrect = q.acceptedAnswers.some(
                (ans) => normalizeNumericInput(ans) === normalizeNumericInput(raw)
              );

              return (
                <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      <span className="font-mono text-sky-700 mr-2">Câu {idx + 1}.</span>
                      {q.prompt}
                    </p>
                    <span className="text-xs text-slate-500 shrink-0">{q.level}</span>
                  </div>

                  <div className="flex items-center gap-3 max-w-xs">
                    <input
                      type="text"
                      disabled={submitted}
                      value={raw}
                      onChange={(e) => setSaAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Nhập kết quả số..."
                      className="w-full px-3.5 py-2 font-mono text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
                    />
                    {q.unit && <span className="text-sm text-slate-600 shrink-0">{q.unit}</span>}
                  </div>

                  {submitted && (
                    <div
                      className={`p-3.5 rounded-lg border text-xs sm:text-sm space-y-1 ${
                        isCorrect
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50/70 border-amber-200 text-amber-950'
                      }`}
                    >
                      <p className="font-semibold flex items-center gap-1.5">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600" />
                        )}
                        Đáp án chuẩn: <span className="font-mono">{q.correctAnswer}</span> {q.unit}
                      </p>
                      <p>{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {!submitted && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
          >
            Nộp bài và xem giải thích chi tiết
          </button>
        </div>
      )}
    </div>
  );
}
