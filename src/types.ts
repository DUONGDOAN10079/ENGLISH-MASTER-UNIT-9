export type Difficulty = 'nhan_biet' | 'thong_hieu' | 'van_dung' | 'all';

export type Unit9Section = 
  | 'all'
  | 'getting_started'
  | 'language_vocab_pron'
  | 'language_grammar_reported'
  | 'reading_environmental_problems'
  | 'speaking_listening_solutions'
  | 'writing_wildlife_org'
  | 'clil_culture_earth_hour'
  | 'looking_back_review';

export interface Question {
  id: string;
  section: Unit9Section;
  difficulty: 'nhan_biet' | 'thong_hieu' | 'van_dung';
  question: string;
  options: string[];
  correctAnswer: number; // 0 for A, 1 for B, 2 for C, 3 for D
  explanation: string;
  textbookRef: string; // e.g. "Tiếng Anh 10 Global Success - Unit 9 (Page 102)"
  subTopic?: string;
}

export interface StudentInfo {
  name: string;
  studentClass: string;
}

export interface TeacherInfo {
  name: string;
  title: string; // e.g. "Cô giáo"
  photoUrl: string; // Teacher photo data URL or image URL
}

export interface QuizConfig {
  section: Unit9Section;
  difficulty: Difficulty;
  questionCount: number; // max 20
  timed: boolean;
  timePerQuestion: number; // in seconds
}

export interface QuizUserAnswer {
  questionId: string;
  selectedOption: number | null;
  isCorrect: boolean;
  timeSpent: number; // seconds
}

export interface QuizResult {
  student: StudentInfo;
  teacher: TeacherInfo;
  config: QuizConfig;
  answers: QuizUserAnswer[];
  totalQuestions: number;
  correctCount: number;
  scoreOutOf10: number;
  percentage: number;
  timeSpentTotal: number;
  difficultyBreakdown: {
    nhan_biet: { total: number; correct: number };
    thong_hieu: { total: number; correct: number };
    van_dung: { total: number; correct: number };
  };
  teacherComment: string;
  teacherRating: 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Cần cố gắng';
  completedAt: string;
}

export interface VocabItem {
  word: string;
  ipa: string;
  partOfSpeech: string;
  vietnamese: string;
  englishDef: string;
  exampleSentence: string;
  section: string;
}
