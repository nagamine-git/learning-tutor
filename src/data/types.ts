export type AxisId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";

export type Axis = {
  id: AxisId;
  name: string;
  emoji: string;
  description: string;
  subtopics: SubTopic[];
};

export type SubTopic = {
  id: string;
  name: string;
  children?: string[];
};

export type Difficulty = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Reference = {
  title: string;
  url: string;
};

export type QuestionOption = {
  label: string;
  detail?: string;
};

export type GlossaryEntry = {
  term: string;
  def: string;
};

type QuestionBase = {
  id: string;
  axisId: AxisId;
  subtopicId?: string;
  difficulty: Difficulty;
  prompt: string;
  explanation: string;
  references?: Reference[];
  /** 用語さえ難しい時の「座学」読み物。STUDY_GUIDES の id を指定 */
  studyGuideIds?: string[];
};

export type StudyGuideSection = {
  heading: string;
  body: string;
};

export type StudyGuide = {
  id: string;
  title: string;
  /** 1-2文の導入。何が学べるか */
  intro: string;
  /** 推定読了時間 (分) */
  estimatedMin: number;
  sections: StudyGuideSection[];
  /** 信頼できる外部記事への導線 */
  furtherReading?: Reference[];
};

export type ChoiceQuestion = QuestionBase & {
  type: "choice";
  code?: string;
  codeLang?: string;
  options: [QuestionOption, QuestionOption, QuestionOption];
  correctIdx: 0 | 1 | 2;
  /** 用語ヒント。問題上の「📖 用語」ボタンで opt-in 表示。ペナルティなし */
  glossary?: GlossaryEntry[];
};

export type CodeTest = {
  name: string;
  /** ユーザーコードの後に評価する式。例: "findDuplicates([1,2,2,3])" */
  call: string;
  /** JSON.stringify で比較する期待値。例: "[2]" */
  expected: string;
};

export type CodeQuestion = QuestionBase & {
  type: "code";
  language: "typescript" | "javascript";
  starter: string;
  tests: CodeTest[];
  /** 段階的ヒント。1段→2段→3段の順に開示 */
  hints?: string[];
  /** 計算量や禁止パターンを正規表現でチェック (任意) */
  forbid?: { pattern: string; message: string }[];
};

export type VimQuestion = QuestionBase & {
  type: "vim";
  initialText: string;
  goalText: string;
  /** 段階的ヒント。1段→2段→3段の順に開示 */
  hints?: string[];
  /** ノーマルモード/インサートモードの操作回数の目安 (採点には未使用、ヒント表示用) */
  parKeystrokes?: number;
};

export type Question = ChoiceQuestion | CodeQuestion | VimQuestion;

export type DayId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Block = {
  id: string;
  dayId: DayId;
  axisId: AxisId;
  title: string;
  intro: string;
  durationMin: number;
  questionIds: string[];
};

export type AnswerRecord = {
  questionId: string;
  /** choice問題のみ意味を持つ */
  chosenIdx?: 0 | 1 | 2;
  correct: boolean;
  ts: number;
};

export type AxisStats = {
  axisId: AxisId;
  deviation: number;
  answered: number;
  correct: number;
};

export type Progress = {
  answers: AnswerRecord[];
  axisStats: Record<AxisId, AxisStats>;
  streak: number;
  bestStreak: number;
  totalXp: number;
  startedAt: number;
  lastUpdatedAt: number;
};
