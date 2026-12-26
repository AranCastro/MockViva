import { accuracyGiven, claimed, withEnglishTerms } from "./heard";
import type { KeyPoint, Pack, Question, Session, Turn } from "./types";

/**
 * Stage 0 marking. It looks for the key points of each question in the answer.
 * AI marking will replace markQuestion(); the shape of the result stays the same.
 */

export type Verdict = "good" | "partial" | "weak" | "skipped" | "unheard";

export interface QuestionMark {
  question: Question;
  /** null means "not heard clearly": no mark, and left out of the total. */
  marks: number | null;
  verdict: Verdict;
  found: KeyPoint[];
  missed: KeyPoint[];
  conflict: boolean;
  said: string[];
  before?: number;
}

export interface SessionMark {
  items: QuestionMark[];
  clear: { marks: number | null; max: number };
  criteria: { id: string; marks: number; max: number; counted: boolean }[];
  /** Out of 100, or null when nothing could be marked. */
  total: number | null;
  counted: number;
}

export function countWords(text: string): number {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
}

/** `full` is the whole answer; `done` leaves out what the student says was not done. */
const mentions = (point: KeyPoint, full: string, done: string) =>
  point.match.some((re) => re.test(point.denialCounts ? full : done)) && !point.not?.test(full);

/** True when an answer disagrees with the page and the last answer does not correct it. */
export function disagrees(q: Question, answers: string[]): boolean {
  if (!q.conflict || answers.length === 0) return false;
  const { accuracy } = q.conflict;
  const right = new RegExp(`\\b${accuracy}\\b`);
  const last = withEnglishTerms(answers[answers.length - 1]);
  return answers.some((a) => accuracyGiven(a).some((n) => n !== accuracy) && !right.test(withEnglishTerms(a))) && !right.test(last);
}

export function markQuestion(question: Question, turn: Turn | undefined): QuestionMark {
  const said = turn?.answers ?? [];
  const base = { question, said, before: turn?.before, conflict: false };

  if (turn?.outcome === "unheard")
    return { ...base, marks: null, verdict: "unheard", found: [], missed: [] };
  if (!turn || turn.outcome === "skipped" || said.length === 0)
    return { ...base, marks: 0, verdict: "skipped", found: [], missed: question.points };

  const own = said.map(claimed).join(". ");
  const full = withEnglishTerms(said.join(". "));
  const done = withEnglishTerms(own);
  const found = question.points.filter((p) => mentions(p, full, done));
  const missed = question.points.filter((p) => !found.includes(p));
  const conflict = disagrees(question, said);

  let share = Math.min(1, found.length / question.need);
  if (found.length === 0) share = countWords(own) >= 4 ? 0.2 : 0;
  if (conflict) share = Math.min(share, 0.3);

  const verdict: Verdict = share >= 0.8 ? "good" : share >= 0.4 ? "partial" : "weak";
  return { ...base, marks: Math.round(share * question.marks), verdict, found, missed, conflict };
}

/** Clear and short: neither a few words nor a speech. Language is never considered. */
function clarity(said: string[]): number {
  const words = countWords(said.join(" "));
  if (words < 4) return 0;
  if (words < 8 || words > 120) return 0.5;
  return 1;
}

export function markSession(pack: Pack, session: Session): SessionMark {
  const items = pack.questions.map((q) => markQuestion(q, session.turns[q.id]));
  const heard = items.filter((i) => i.marks !== null);
  const answered = heard.filter((i) => i.verdict !== "skipped");

  const clearMax = pack.criteria.find((c) => c.id === "clear")?.marks ?? 0;
  const clearMarks =
    heard.length === 0
      ? null
      : Math.round((clearMax * answered.reduce((n, i) => n + clarity(i.said), 0)) / heard.length);

  const criteria = pack.criteria.map((c) => {
    if (c.id === "clear")
      return { id: c.id, marks: clearMarks ?? 0, max: c.marks, counted: clearMarks !== null };
    const own = heard.filter((i) => i.question.criterion === c.id);
    return {
      id: c.id,
      marks: own.reduce((n, i) => n + (i.marks ?? 0), 0),
      max: own.reduce((n, i) => n + i.question.marks, 0),
      counted: own.length > 0,
    };
  });

  const counted = criteria.filter((c) => c.counted);
  const max = counted.reduce((n, c) => n + c.max, 0);
  const got = counted.reduce((n, c) => n + c.marks, 0);
  return {
    items,
    clear: { marks: clearMarks, max: clearMax },
    criteria,
    total: max === 0 ? null : Math.round((100 * got) / max),
    counted: heard.length,
  };
}

/** Share of marks earned, used to order "fix these first". */
export const share = (i: QuestionMark) => (i.marks === null ? 1 : i.marks / i.question.marks);

export function weakest(items: QuestionMark[], n: number): QuestionMark[] {
  return items
    .filter((i) => share(i) < 0.8)
    .sort((a, b) => share(a) - share(b) || b.question.marks - a.question.marks)
    .slice(0, n);
}
