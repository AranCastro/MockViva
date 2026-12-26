"use client";
import { useLayoutEffect, useRef, useState, useEffect } from "react";
import type { QuestionMark } from "@/lib/marking";
import type { AskLang, Pack } from "@/lib/types";
import { useWords } from "@/lib/words";
import { SourceSheet } from "./SourceSheet";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Holds the pen strokes back until the page is on screen, then draws them once. */
function useDrawOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [waiting, setWaiting] = useState(false);
  useBrowserLayoutEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setWaiting(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWaiting(false);
        io.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, waiting };
}

export function MarkCircle({ marks, max }: { marks: number | null; max: number }) {
  if (marks === null) return null;
  return (
    <span className="circled">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M62 5C34 0 6 10 4 31s28 26 52 25 41-14 40-30S72 3 40 8" pathLength="1" />
      </svg>
      <b>{marks}</b>/{max}
    </span>
  );
}

export function MarkedAnswer({
  mark,
  pack,
  askLang,
  onAgain,
  level: H = "h3",
}: {
  mark: QuestionMark;
  pack: Pack;
  askLang: AskLang;
  onAgain?: (id: string) => void;
  level?: "h2" | "h3";
}) {
  const { t, x, ui } = useWords();
  const { ref, waiting } = useDrawOnce<HTMLElement>();
  const q = mark.question;
  const page = pack.pages.find((p) => p.id === q.pageId)!;
  const good = mark.verdict === "good";
  const unheard = mark.verdict === "unheard";
  const remark = unheard
    ? t("notHeard")
    : mark.verdict === "skipped"
      ? t("saidNothing")
      : good
      ? x(q.good)
      : mark.conflict && q.conflict
        ? x(q.conflict.remark)
        : x(q.weak);
  // A better answer comes in the language the student was asked in.
  const say = q.say?.[askLang === "en" ? "en" : "ta"];
  const sayLang = askLang === "en" ? "en" : "ta";

  return (
    <article ref={ref} className={`marked${waiting ? " waiting" : ""}`} id={`q-${q.id}`} tabIndex={-1}>
      <SourceSheet
        page={page}
        quote={q.quote}
        pen={good ? "blue" : "red"}
        excerpt
        remark={
          <div className={`remark ${good ? "remark-good" : "remark-weak"}`} lang={ui}>
            <svg className="tail" viewBox="0 0 24 30" aria-hidden="true">
              {good ? (
                <path d="M3 17c3 2 4 5 6 9C12 16 16 9 22 4" pathLength="1" />
              ) : (
                <path d="M5 1c-3 11 0 19 17 20" pathLength="1" />
              )}
            </svg>
            <p>{remark}</p>
            <div className="mark">
              <MarkCircle marks={mark.marks} max={q.marks} />
              {mark.before !== undefined && <span className="was">{t("was", mark.before)}</span>}
            </div>
          </div>
        }
      />
      <div className="spoken">
        <H lang={askLang === "en" ? "en" : "ta"}>{q.ask[askLang]}</H>
        <dl>
          {mark.said.length > 0 && (
            <div>
              <dt>{t("youSaid")}</dt>
              {mark.said.map((s, i) => (
                <dd key={i}>&ldquo;{s}&rdquo;</dd>
              ))}
            </div>
          )}
          {!good && mark.said.length > 0 && mark.missed.length > 0 && (
            <div>
              <dt>{t("leftOut")}</dt>
              <dd>
                <ul>
                  {mark.missed.map((p) => (
                    <li key={p.label.en}>{x(p.label)}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
          {!good && say && (
            <div className="say">
              <dt>{t("sayLike")}</dt>
              <dd lang={sayLang}>&ldquo;{say}&rdquo;</dd>
            </div>
          )}
          {!good && q.gap && (
            <div>
              <dt>{t("missing")}</dt>
              <dd>{x(q.gap)}</dd>
            </div>
          )}
        </dl>
        {!good && onAgain && (
          <button type="button" className="btn btn-line" onClick={() => onAgain(q.id)}>
            {t("again")}
          </button>
        )}
      </div>
    </article>
  );
}
