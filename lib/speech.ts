"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { AskLang } from "./types";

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

const listenLang: Record<AskLang, string> = { en: "en-IN", tg: "ta-IN", ta: "ta-IN" };
export type ListenProblem = "blocked" | "offline" | "unheard" | null;

const SILENCE_MS = 15_000;

export function useListen(lang: AskLang, onText: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [silent, setSilent] = useState(false);
  const [problem, setProblem] = useState<ListenProblem>(null);
  const rec = useRef<Recognition | null>(null);
  const wanted = useRef(false);
  const heard = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const report = useRef(onText);
  useEffect(() => {
    report.current = onText;
  });

  const watchSilence = useCallback(() => {
    clearTimeout(timer.current);
    setSilent(false);
    timer.current = setTimeout(() => setSilent(true), SILENCE_MS);
  }, []);

  const finish = useCallback((why: ListenProblem) => {
    wanted.current = false;
    clearTimeout(timer.current);
    setListening(false);
    setSilent(false);
    setProblem(why);
  }, []);

  const start = useCallback(
    (already = "") => {
      const Class = recognitionClass();
      if (!Class || wanted.current) return;
      let kept = already.trim();
      heard.current = false;
      wanted.current = true;
      setProblem(null);

      const run = () => {
        const r = new Class();
        rec.current = r;
        r.lang = listenLang[lang];
        r.continuous = false; // Android repeats old words in continuous mode, so run() restarts it.
        r.interimResults = true;
        let settled = "";
        r.onresult = (e) => {
          let interim = "";
          settled = "";
          for (let i = 0; i < e.results.length; i++) {
            const text = e.results[i][0].transcript.trim();
            if (e.results[i].isFinal) settled += ` ${text}`;
            else interim += ` ${text}`;
          }
          heard.current = true;
          watchSilence();
          report.current(`${kept}${settled}${interim}`.trim());
        };
        r.onerror = (e) => {
          if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") finish("blocked");
          else if (e.error === "network") finish("offline");
        };
        // Phones end recognition after a pause. Start again until the student taps.
        r.onend = () => {
          kept = `${kept}${settled}`.trim();
          settled = "";
          if (wanted.current) setTimeout(() => wanted.current && run(), 150);
        };
        try {
          r.start();
        } catch {
          finish("blocked");
        }
      };
      setListening(true);
      watchSilence();
      run();
    },
    [finish, lang, watchSilence],
  );

  const stop = useCallback(() => {
    if (!wanted.current) return;
    finish(heard.current ? null : "unheard");
    rec.current?.stop();
  }, [finish]);

  const cancel = useCallback(() => {
    finish(null);
    if (rec.current) rec.current.onresult = null;
    rec.current?.abort();
  }, [finish]);

  useEffect(
    () => () => {
      wanted.current = false;
      clearTimeout(timer.current);
      if (rec.current) rec.current.onresult = null;
      rec.current?.abort();
    },
    [],
  );

  return { listening, silent, problem, start, stop, cancel };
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
