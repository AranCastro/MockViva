"use client";
import { useSyncExternalStore } from "react";
import { type AppState, emptyState, readSaved } from "./saved";
import type { Session, UiLang } from "./types";

/** Answers stay on this device. Nothing here is sent to a server in stage 0. */
const KEY = "viva-ready:v1";
let state: AppState = emptyState;
/** The saved text that `state` was read from or written as. */
let known: string | null = null;
let loaded = false;
let saving = true;
const listeners = new Set<() => void>();

/** Takes in what another tab has saved or deleted. Returns true when something changed. */
function refresh(): boolean {
  if (!saving) return false;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === known) return false;
    known = raw;
    state = readSaved(raw);
    return true;
  } catch {
    saving = false; // Storage is blocked. The session still works until the page closes.
    return false;
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  refresh();
  const follow = () => {
    if (refresh()) listeners.forEach((l) => l());
  };
  window.addEventListener("storage", follow);
  // A sleeping tab can miss the event, so look again when it wakes.
  window.addEventListener("pageshow", follow);
  document.addEventListener("visibilitychange", follow);
}

function change(next: (now: AppState) => AppState) {
  load();
  refresh();
  state = next(state);
  try {
    if (saving) {
      const raw = JSON.stringify(state);
      window.localStorage.setItem(KEY, raw);
      known = raw;
    }
  } catch {
    saving = false; // Storage is full. Keep working in memory.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getState = (): AppState => {
  load();
  return state;
};

export const useApp = () => useSyncExternalStore(subscribe, getState, () => emptyState);

/** False during the first render, before saved answers have been read. */
export const useReady = () => useSyncExternalStore(subscribe, () => true, () => false);

export const setUi = (ui: UiLang) => change((now) => ({ ...now, ui }));

export const saveSession = (session: Session) =>
  change((now) => ({ ...now, sessions: { ...now.sessions, [session.mode]: session } }));

export const deleteAnswers = () => change((now) => ({ ...now, sessions: {} }));
