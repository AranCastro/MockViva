"use client";
import { useSyncExternalStore } from "react";
import type { Mode, Session, UiLang } from "./types";

/** Everything stays on this device. Nothing is sent to a server in stage 0. */
export interface AppState {
  ui: UiLang;
  sessions: Partial<Record<Mode, Session>>;
}

const KEY = "viva-ready:v1";
const initial: AppState = { ui: "en", sessions: {} };
let state: AppState = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...JSON.parse(raw) };
  } catch {
    // Private browsing or a damaged entry: start fresh and keep working in memory.
  }
}

function set(next: AppState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage is full or blocked. The session still works until the page closes.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const snapshot = () => {
  load();
  return state;
};

export const useApp = () => useSyncExternalStore(subscribe, snapshot, () => initial);

/** False during the first render, before saved answers have been read. */
export const useReady = () => useSyncExternalStore(subscribe, () => true, () => false);

export const setUi = (ui: UiLang) => set({ ...snapshot(), ui });

export const saveSession = (session: Session) => {
  const s = snapshot();
  set({ ...s, sessions: { ...s.sessions, [session.mode]: session } });
};

export const deleteAnswers = () => set({ ...snapshot(), sessions: {} });
