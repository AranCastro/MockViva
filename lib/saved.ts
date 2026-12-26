import { packs } from "@/content";
import { newSession } from "./session";
import type { Mode, Session, Turn, UiLang } from "./types";
import { MODES } from "./types";

/** Reads what the browser kept. Anything damaged, or from an unknown version, is left out. */
export interface AppState {
  ui: UiLang;
  sessions: Partial<Record<Mode, Session>>;
}

export const emptyState: AppState = { ui: "en", sessions: {} };

type Loose = Record<string, unknown>;
const isObject = (v: unknown): v is Loose => typeof v === "object" && v !== null && !Array.isArray(v);
const oneOf = (v: unknown, ...allowed: unknown[]) => allowed.includes(v);
const isCount = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;

const isTurn = (v: unknown): v is Turn =>
  isObject(v) &&
  Array.isArray(v.answers) &&
  v.answers.every((a) => typeof a === "string") &&
  oneOf(v.followedUp, null, "short", "conflict") &&
  typeof v.hinted === "boolean" &&
  oneOf(v.outcome, "open", "answered", "skipped", "unheard") &&
  (v.before === undefined || isCount(v.before));

function readSession(mode: Mode, saved: unknown): Session | null {
  if (!isObject(saved)) return null;
  const pack = packs[mode];
  const ids = pack.questions.map((q) => q.id);
  const base = newSession(mode, { level: pack.defaultLevel, style: "normal", askLang: "tg" });
  const s: Loose = { ...base, ...saved };
  const good =
    s.mode === mode &&
    pack.levels.some((l) => l.id === s.level) &&
    oneOf(s.style, "friendly", "normal", "strict") &&
    oneOf(s.askLang, "en", "tg", "ta") &&
    oneOf(s.speakLang, undefined, "en", "ta") &&
    oneOf(s.prompt, "question", "followup", "conflict", "hint") &&
    isObject(s.corrections) &&
    Object.values(s.corrections).every((c) => typeof c === "string") &&
    isCount(s.index) &&
    s.index < ids.length &&
    isCount(s.followUpsUsed) &&
    isCount(s.seconds) &&
    [s.unlocked, s.voice, s.finished].every((b) => typeof b === "boolean") &&
    isObject(s.turns) &&
    Object.entries(s.turns).every(([id, turn]) => ids.includes(id) && isTurn(turn)) &&
    (s.again === null || (isObject(s.again) && oneOf(s.again.id, ...ids) && (s.again.turn === undefined || isTurn(s.again.turn)))) &&
    oneOf(s.backTo, null, ...ids) &&
    (s.draft === undefined || (isObject(s.draft) && typeof s.draft.at === "string" && typeof s.draft.text === "string"));
  return good ? (s as unknown as Session) : null;
}

export function readSaved(raw: string | null): AppState {
  let saved: unknown;
  try {
    saved = JSON.parse(raw ?? "");
  } catch {
    return emptyState;
  }
  if (!isObject(saved)) return emptyState;
  const sessions: AppState["sessions"] = {};
  for (const mode of MODES) {
    const s = isObject(saved.sessions) ? readSession(mode, saved.sessions[mode]) : null;
    if (s) sessions[mode] = s;
  }
  return { ui: saved.ui === "ta" ? "ta" : "en", sessions };
}
