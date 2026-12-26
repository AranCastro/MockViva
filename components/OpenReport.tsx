"use client";
import { type PointerEvent, useRef, useState } from "react";
import { packs } from "@/content";
import type { Question } from "@/lib/types";
import { useWords } from "@/lib/words";
import { Leaf } from "./Leaf";
import { Quoted } from "./SourceSheet";

const pack = packs.viva;
const shown = ["accuracy", "why-rf", "limits"]
  .map((id) => pack.questions.find((q) => q.id === id))
  .filter((q): q is Question => Boolean(q));

function BookPage({ q }: { q: Question }) {
  const { x, ui } = useWords();
  const page = pack.pages.find((p) => p.id === q.pageId)!;
  return (
    <div className="bp">
      <p className="bp-head">
        <span>{x(page.label)}</span>
        <span lang="en">{page.heading}</span>
      </p>
      <p className="bp-text" lang="en">
        <Quoted text={page.body.find((b) => b.includes(q.quote))!} quote={q.quote} className="pen pen-red" />
      </p>
      <p className="bp-ask" lang={ui}>
        {q.ask[ui === "ta" ? "tg" : "en"]}
      </p>
      <p className="bp-folio" aria-hidden="true">
        {page.folio}
      </p>
    </div>
  );
}

/** The cut edges of the pages and the cloth of the spine, for one half of the book. */
const Edges = () => (
  <>
    <i className="edge edge-foot" />
    <i className="edge edge-fore" />
    <i className="edge edge-spine" />
  </>
);

/** The sample report in 3D. It opens once, then the student can turn its pages. */
export function OpenReport() {
  const { t } = useWords();
  const [at, setAt] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const book = useRef<HTMLDivElement>(null);
  const q = shown[at % shown.length];

  const turn = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTurning(still ? null : at);
    setAt(at + 1);
  };

  // With a mouse, the book leans a little towards the pointer.
  const lean = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !book.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    book.current.style.setProperty("--lean-y", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    book.current.style.setProperty("--lean-x", `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
  };
  const rest = () => {
    book.current?.style.removeProperty("--lean-x");
    book.current?.style.removeProperty("--lean-y");
  };

  return (
    <section className="stage" aria-label={t("sampleReport")} onPointerMove={lean} onPointerLeave={rest}>
      <div className="stage-view">
        <div className="book3d" ref={book}>
          <i className="book-shadow" />
          <div className="half half-back">
            <i className="board" />
            <Edges />
            <div className="face" aria-live="polite" onClick={turn}>
              <BookPage key={at} q={q} />
              {turning !== null && <i key={`cast-${at}`} className="cast" />}
            </div>
          </div>
          <div className="half half-front" aria-hidden="true">
            <i className="book-shadow book-shadow-front" />
            <div className="board board-cover" lang="en">
              <p>Project report</p>
              <strong>Flood mapping of the lower Adyar basin</strong>
            </div>
            <Edges />
            <i className="face face-left" />
          </div>
          <i className="left-page" />
          {turning !== null && (
            <Leaf key={at} onTurned={() => setTurning(null)}>
              <BookPage q={shown[turning % shown.length]} />
            </Leaf>
          )}
        </div>
      </div>
      <button type="button" className="turn-page" onClick={turn}>
        {t("another")}
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d="M3 16V5c4-2 6-1 7 1 1-2 3-3 7-1v11c-4-1.5-6-1-7 .5C9 15 7 14.5 3 16ZM10 6v10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </button>
    </section>
  );
}

/** The sample file, closed: a bound report, or a resume with the job post under it. */
export function ClosedFile({ kind, title }: { kind: "report" | "resume"; title: string }) {
  if (kind === "resume")
    return (
      <div className="closed closed-papers" aria-hidden="true">
        <i />
        <i />
      </div>
    );
  return (
    <div className="closed" aria-hidden="true">
      <div className="closed-book">
        <div className="closed-cover" lang="en">
          {title}
        </div>
        <i className="closed-spine" />
        <i className="closed-fore" />
        <i className="closed-foot" />
      </div>
    </div>
  );
}
