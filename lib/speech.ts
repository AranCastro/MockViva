"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { AskLang, SpeakLang } from "./types";

/**
 * Browser speech, for the demo only. Stage 2 replaces this file with Sarvam;
 * the screens use only the two hooks below.
 */

interface RecognitionResult {
  isFinal: boolean;
  0: { transcript: string };
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: (() => void) | null;
  onresult: ((e: { resultIndex: number; results: ArrayLike<RecognitionResult> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type RecognitionClass = new () => Recognition;

const recognitionClass = (): RecognitionClass | undefined => {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as Record<string, RecognitionClass | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

const noop = () => () => {};
export const useCanListen = () =>
  useSyncExternalStore(noop, () => Boolean(recognitionClass()), () => false);

const listenLang: Record<SpeakLang, string> = { en: "en-IN", ta: "ta-IN" };
export type ListenProblem = "blocked" | "nomic" | "nolang" | "offline" | "unheard";
const problems: Record<string, ListenProblem | undefined> = {
  "not-allowed": "blocked",
  "service-not-allowed": "blocked",
  "audio-capture": "nomic",
  "language-not-supported": "nolang",
  network: "offline",
};

const SILENCE_MS = 15_000;
/** How long to wait for the last words after the student taps. */
const LAST_WORDS_MS = 2_000;

/**
 * Listens to the student. The browser asks for the microphone at the first start(),
 * so start() must come from a tap, and `asking` stays true until it is allowed.
 */
export function useListen(lang: SpeakLang, onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [asking, setAsking] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [silent, setSilent] = useState(false);
  const [problem, setProblem] = useState<ListenProblem | null>(null);
  const rec = useRef<Recognition | null>(null);
  /** The number of the current start(). Late events from an older one are ignored. 0 means none. */
  const turn = useRef(0);
  const lastTurn = useRef(0);
  const wanted = useRef(false);
  const heard = useRef(false);
  const live = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const report = useRef(onText);
  useEffect(() => {
    report.current = onText;
  });

  // Where the browser tells, know beforehand, and notice when a blocked microphone is allowed.
  useEffect(() => {
    let status: PermissionStatus | undefined;
    let gone = false;
    const read = () => {
      const yes = status?.state === "granted";
      setAllowed(yes);
      if (yes) setProblem((p) => (p === "blocked" ? null : p));
    };
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((s) => {
        if (gone) return;
        status = s;
        s.addEventListener("change", read);
        read();
      })
      .catch(() => {}); // Older browsers cannot tell. The first tap still asks.
    return () => {
      gone = true;
      status?.removeEventListener("change", read);
    };
  }, []);

  const watchSilence = useCallback(() => {
    clearTimeout(timer.current);
    setSilent(false);
    timer.current = setTimeout(() => setSilent(true), SILENCE_MS);
  }, []);

  const finish = useCallback((why: ListenProblem | null) => {
    turn.current = 0;
    wanted.current = false;
    clearTimeout(timer.current);
    setListening(false);
    setAsking(false);
    setFinishing(false);
    setSilent(false);
    setProblem(why);
  }, []);

  const start = useCallback(
    (already = "") => {
      const Class = recognitionClass();
      if (!Class || turn.current) return;
      const mine = (turn.current = ++lastTurn.current);
      const current = () => turn.current === mine;
      let kept = already.trim();
      heard.current = false;
      live.current = false;
      wanted.current = true;
      setProblem(null);
      const opened = () => {
        if (live.current || !current() || !wanted.current) return;
        live.current = true;
        setAsking(false);
        setAllowed(true);
        watchSilence();
      };

      const run = () => {
        const r = new Class();
        rec.current = r;
        r.lang = listenLang[lang];
        r.continuous = false; // Android repeats old words in continuous mode, so run() restarts it.
        r.interimResults = true;
        let settled = "";
        r.onstart = opened;
        r.onresult = (e) => {
          if (!current()) return;
          opened();
          let interim = "";
          settled = "";
          for (let i = 0; i < e.results.length; i++) {
            const text = e.results[i][0].transcript.trim();
            if (e.results[i].isFinal) settled += ` ${text}`;
            else interim += ` ${text}`;
          }
          heard.current = true;
          if (wanted.current) watchSilence();
          report.current(`${kept}${settled}${interim}`.trim());
        };
        r.onerror = (e) => {
          const why = problems[e.error];
          if (why && current() && (wanted.current || !heard.current)) finish(why);
        };
        // Phones end recognition after a pause. Start again until the student taps.
        r.onend = () => {
          if (!current()) return;
          if (!wanted.current) return finish(heard.current ? null : "unheard");
          kept = `${kept}${settled}`.trim();
          settled = "";
          setTimeout(() => {
            if (!current()) return;
            if (wanted.current) run();
            else finish(heard.current ? null : "unheard");
          }, 150);
        };
        try {
          r.start();
        } catch {
          finish("blocked");
        }
      };
      setListening(true);
      setAsking(true);
      run();
    },
    [finish, lang, watchSilence],
  );

  const cancel = useCallback(() => {
    finish(null);
    rec.current?.abort();
  }, [finish]);

  /** The last words arrive a moment after the tap, so `listening` ends only when they are in. */
  const stop = useCallback(() => {
    if (!wanted.current) return;
    if (!live.current) return cancel();
    wanted.current = false;
    setSilent(false);
    setFinishing(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      finish(heard.current ? null : "unheard");
      rec.current?.abort();
    }, LAST_WORDS_MS);
    rec.current?.stop();
  }, [cancel, finish]);

  useEffect(
    () => () => {
      turn.current = 0;
      wanted.current = false;
      clearTimeout(timer.current);
      rec.current?.abort();
    },
    [],
  );

  return { listening, asking, finishing, allowed, silent, problem, start, stop, cancel };
}

/** Reads a question aloud. canSpeak is false when the device has no voice for the language. */
export function useSpeak() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const read = () => setVoices(synth.getVoices());
    read();
    synth.addEventListener?.("voiceschanged", read);
    return () => {
      synth.removeEventListener?.("voiceschanged", read);
      synth.cancel();
    };
  }, []);

  const voiceFor = useCallback(
    (lang: AskLang) => {
      const want = lang === "en" ? "en" : "ta";
      const fit = voices.filter((v) => v.lang.toLowerCase().startsWith(want));
      return fit.find((v) => /[-_]in$/i.test(v.lang)) ?? fit[0];
    },
    [voices],
  );

  const speak = useCallback(
    (text: string, lang: AskLang) => {
      const voice = voiceFor(lang);
      if (!voice) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    },
    [voiceFor],
  );
  const hush = useCallback(() => window.speechSynthesis?.cancel(), []);

  return { canSpeak: (lang: AskLang) => Boolean(voiceFor(lang)), speak, hush };
}
