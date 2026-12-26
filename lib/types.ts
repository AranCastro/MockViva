export type Mode = "viva" | "interview";
export const MODES: Mode[] = ["viva", "interview"];

/** Language of buttons, labels and remarks. */
export type UiLang = "en" | "ta";
/** Language the examiner asks in. "tg" is Tanglish. */
export type AskLang = "en" | "tg" | "ta";
/** Language the microphone listens for. Tamil also covers Tanglish. */
export type SpeakLang = "en" | "ta";
export type Style = "friendly" | "normal" | "strict";
export type Level = "ug" | "pg" | "phd" | "hr" | "technical" | "mixed";

export type Text = Record<UiLang, string>;
export type Ask = Record<AskLang, string>;

/** One thing a good answer mentions. Any pattern matching is enough. */
export interface KeyPoint {
  label: Text;
  match: RegExp[];
  /** The point is not earned when the answer also says this. */
  not?: RegExp;
  /** "I did not ..." can be the point itself, as when naming a limit. */
  denialCounts?: true;
}

export interface Question {
  id: string;
  stage: Text;
  criterion: string;
  marks: number;
  ask: Ask;
  /** Every question must point to a page, and to words found on it. */
  pageId: string;
  quote: string;
  hint: Text;
  points: KeyPoint[];
  /** How many key points earn full marks. */
  need: number;
  followUp: Ask;
  /** The accuracy on the page, in percent. An answer that gives another figure disagrees with it. */
  conflict?: { accuracy: number; ask: Ask; remark: Text };
  weak: Text;
  good: Text;
  /** A better answer, using only facts in the file. */
  say?: Text;
  /** Set when the file does not contain the fact needed. */
  gap?: Text;
}

export interface SourcePage {
  id: string;
  label: Text;
  see: Text;
  heading: string;
  /** Resumes and job posts are lists of lines; reports are prose. */
  kind: "prose" | "lines";
  body: string[];
  folio?: string;
}

export interface Criterion {
  id: string;
  label: Text;
  marks: number;
}

export interface SummaryField {
  id: string;
  label: Text;
  value: string;
}

export interface Pack {
  mode: Mode;
  title: string;
  summary: SummaryField[];
  levels: { id: Level; label: Text }[];
  defaultLevel: Level;
  pages: SourcePage[];
  criteria: Criterion[];
  questions: Question[];
}

export type Prompt = "question" | "followup" | "conflict" | "hint";

export interface Turn {
  answers: string[];
  followedUp: "short" | "conflict" | null;
  hinted: boolean;
  outcome: "open" | "answered" | "skipped" | "unheard";
  /** Marks before "Answer this again". */
  before?: number;
}

export interface Session {
  mode: Mode;
  level: Level;
  style: Style;
  askLang: AskLang;
  corrections: Record<string, string>;
  index: number;
  prompt: Prompt;
  followUpsUsed: number;
  turns: Record<string, Turn>;
  unlocked: boolean;
  voice: boolean;
  /** Set on the microphone screen. Until then it follows the question language. */
  speakLang?: SpeakLang;
  /** An answer not given yet, and the question it belongs to. */
  draft?: { at: string; text: string };
  seconds: number;
  finished: boolean;
  /** Question being answered again from the report, with the old answer kept safe. */
  again: { id: string; turn: Turn | undefined } | null;
  /** The remark to return to after answering again. */
  backTo: string | null;
}
