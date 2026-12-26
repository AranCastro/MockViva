import { countWords, disagrees, markQuestion, type QuestionMark } from "./marking";
import type { Mode, Pack, Question, Session, SpeakLang, Turn } from "./types";

/** Pure rules for what happens after each answer. Plan section 4.3. */

export const FREE_QUESTIONS = 3;
export const MAX_FOLLOW_UPS = 2;
const SHORT_ANSWER = 8;

export function newSession(
  mode: Mode,
  settings: Pick<Session, "level" | "style" | "askLang"> & { corrections?: Record<string, string> },
): Session {
  return {
    mode,
    corrections: {},
    ...settings,
    index: 0,
    prompt: "question",
    followUpsUsed: 0,
    turns: {},
    unlocked: false,
    voice: false,
    seconds: 0,
    finished: false,
    again: null,
    backTo: null,
  };
}

const emptyTurn = (): Turn => ({ answers: [], followedUp: null, hinted: false, outcome: "open" });

export const currentQuestion = (s: Session, pack: Pack): Question => pack.questions[s.index];

export const speakLang = (s: Session): SpeakLang => s.speakLang ?? (s.askLang === "en" ? "en" : "ta");

/** How the old answer was marked, to show while the same question is answered again. */
export const lastTime = (s: Session, pack: Pack): QuestionMark | null =>
  s.again ? markQuestion(currentQuestion(s, pack), s.again.turn) : null;

export const needsUnlock = (s: Session) =>
  !s.unlocked && !s.finished && !s.again && s.index >= FREE_QUESTIONS;

function withTurn(s: Session, q: Question, change: Partial<Turn>): Session {
  const turn = { ...(s.turns[q.id] ?? emptyTurn()), ...change };
  return { ...s, turns: { ...s.turns, [q.id]: turn } };
}

function advance(s: Session, pack: Pack): Session {
  if (s.again) return { ...s, prompt: "question", finished: true, again: null, backTo: s.again.id };
  const index = s.index + 1;
  if (index >= pack.questions.length) return { ...s, prompt: "question", finished: true };
  return { ...s, index, prompt: "question" };
}

export function answer(s: Session, pack: Pack, text: string): Session {
  const q = currentQuestion(s, pack);
  const turn = s.turns[q.id] ?? emptyTurn();
  const answers = [...turn.answers, text.trim()];
  const next = withTurn(s, q, { answers, outcome: "answered" });

  if (!turn.followedUp && s.followUpsUsed < MAX_FOLLOW_UPS) {
    const kind = disagrees(q, answers) ? "conflict" : countWords(text) < SHORT_ANSWER ? "short" : null;
    if (kind)
      return {
        ...withTurn(next, q, { followedUp: kind }),
        followUpsUsed: s.followUpsUsed + 1,
        prompt: kind === "conflict" ? "conflict" : "followup",
      };
  }
  return advance(next, pack);
}

/** One hint for each question, then move on. An earlier answer still counts. */
export function dontKnow(s: Session, pack: Pack): Session {
  const q = currentQuestion(s, pack);
  const turn = s.turns[q.id] ?? emptyTurn();
  if (!turn.hinted && turn.answers.length === 0)
    return { ...withTurn(s, q, { hinted: true }), prompt: "hint" };
  return skip(s, pack);
}

export function skip(s: Session, pack: Pack): Session {
  const q = currentQuestion(s, pack);
  const answered = (s.turns[q.id]?.answers.length ?? 0) > 0;
  return advance(withTurn(s, q, { outcome: answered ? "answered" : "skipped" }), pack);
}

export function notHeard(s: Session, pack: Pack): Session {
  const q = currentQuestion(s, pack);
  const answered = (s.turns[q.id]?.answers.length ?? 0) > 0;
  // Nothing new was heard, so the old answer and its marks stay.
  if (s.again && !answered) return cancelAgain(s);
  return advance(withTurn(s, q, { outcome: answered ? "answered" : "unheard" }), pack);
}

export function startAgain(s: Session, pack: Pack, id: string): Session {
  const index = pack.questions.findIndex((q) => q.id === id);
  if (index < 0) return s;
  const old = s.turns[id];
  const before = markQuestion(pack.questions[index], old).marks ?? undefined;
  return {
    ...s,
    index,
    prompt: "question",
    finished: false,
    followUpsUsed: MAX_FOLLOW_UPS - 1,
    again: { id, turn: old },
    turns: { ...s.turns, [id]: { ...emptyTurn(), before } },
  };
}

/** The session to show as a report. While one question is answered again, the old answer still counts. */
export const reportOf = (s: Session): Session | null => (s.finished ? s : s.again ? cancelAgain(s) : null);

/** Leaving without a new answer puts the old one back. */
export function cancelAgain(s: Session): Session {
  if (!s.again) return s;
  const { id, turn } = s.again;
  const turns = { ...s.turns };
  if (turn) turns[id] = turn;
  else delete turns[id];
  return { ...s, turns, prompt: "question", finished: true, again: null, backTo: id };
}
