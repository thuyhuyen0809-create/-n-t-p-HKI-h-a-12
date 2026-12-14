export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5_b15';

export type AppTab = 'overview' | 'theory' | 'simulations' | 'flashcards' | 'exam';

export interface ChapterMeta {
  id: ChapterId;
  shortLabel: string;
  title: string;
  subtitle: string;
  lessonsRange: string;
  examWeight: string;
  summary: string;
}

export interface ComparisonRow {
  criterion: string;
  values: string[];
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: ComparisonRow[];
}

export interface FormulaCard {
  name: string;
  formula: string;
  molarMass?: string;
  note: string;
}

export interface LessonNote {
  id: string;
  chapterId: ChapterId;
  lessonNumber: string;
  title: string;
  durationMinutes: number;
  coreConcepts: string[];
  keyReactions: {
    label: string;
    equation: string;
    condition?: string;
    note?: string;
  }[];
  formulas?: FormulaCard[];
  comparisonTable?: ComparisonTable;
  examTraps: string[];
}

export interface FlashcardItem {
  id: string;
  chapterId: ChapterId;
  category: 'Công thức' | 'Tính chất' | 'Nhận biết' | 'Cấu tạo & Ứng dụng';
  front: string;
  back: string;
  equation?: string;
  tip?: string;
}

export interface McqQuestion {
  id: string;
  chapterId: ChapterId;
  level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface TrueFalseStatement {
  key: 'a' | 'b' | 'c' | 'd';
  text: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  chapterId: ChapterId;
  stem: string;
  statements: [
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
  ];
}

export interface ShortAnswerQuestion {
  id: string;
  chapterId: ChapterId;
  level: 'Thông hiểu' | 'Vận dụng';
  prompt: string;
  unit?: string;
  correctAnswer: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface ExamAttemptRecord {
  id: string;
  dateIso: string;
  modeLabel: string;
  score: number;
  maxScore: number;
  durationSeconds: number;
  part1Correct: number;
  part1Total: number;
  part2Score: number;
  part2Max: number;
  part3Correct: number;
  part3Total: number;
}

export interface StudyProgress {
  completedLessonIds: string[];
  masteredFlashcardIds: string[];
  bookmarkedLessonIds: string[];
  examHistory: ExamAttemptRecord[];
}
