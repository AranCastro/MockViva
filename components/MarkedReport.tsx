"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { packs } from "@/content";
import { type SessionMark, markSession, share, weakest } from "@/lib/marking";
import { reportOf, startAgain } from "@/lib/session";
import { saveSession } from "@/lib/store";
import type { Mode, Pack } from "@/lib/types";
import { useWords } from "@/lib/words";
import { MarkCircle, MarkedAnswer } from "./MarkedAnswer";
import { Shell } from "./Shell";
import { useSession } from "./useSession";

/** The marks boxes from the front of an answer booklet. Each box opens its remark. */
function MarksGrid({ result }: { result: SessionMark }) {
  const { t, ui } = useWords();
  return (
    <ol className="booklet">
      {result.items.map((i, n) => (
        <li key={i.question.id} className={i.marks !== null && share(i) < 0.8 ? "low" : ""}>
          <a
            href={`#q-${i.question.id}`}
            aria-label={`${t("gridQ")} ${n + 1}: ${
              i.marks === null ? t("notHeard") : ui === "ta" ? `${i.question.marks}-க்கு ${i.marks}` : `${i.marks} out of ${i.question.marks}`
            }`}
          >
            <span className="box-no">{n + 1}</span>
            <span className="box-mark">
              {i.marks ?? "–"}
              <small>/{i.question.marks}</small>
            </span>
          </a>
        </li>
      ))}
      <li className="box-clear">
        <span className="box-no">{t("gridClear")}</span>
        <span className="box-mark">
          {result.clear.marks ?? "–"}
          <small>/{result.clear.max}</small>
        </span>
      </li>
    </ol>
  );
}

function strongAndWeak(pack: Pack, r: SessionMark) {
  const ranked = r.criteria.filter((c) => c.counted).sort((a, b) => b.marks / b.max - a.marks / a.max);
  const label = (id: string) => pack.criteria.find((c) => c.id === id)!.label;
  const best = ranked[0];
  const last = ranked[ranked.length - 1];
  return {
    strong: best && best.marks / best.max >= 0.6 ? label(best.id) : null,
    weak: last && last.marks / last.max < 0.8 ? label(last.id) : null,
  };
}

export function MarkedReport({ mode }: { mode: Mode }) {
  const { t, x, ui } = useWords();
  const { session: saved, ready } = useSession(mode, false);
  const session = saved && reportOf(saved);
  const open = saved?.again?.id;
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const viva = mode === "viva";

  const finished = Boolean(session);
  useEffect(() => {
    if (!finished) return;
    // A box in the marks grid may point inside a folded answer: unfold it first.
    const openTarget = () => {
      const el = document.getElementById(window.location.hash.slice(1));
      const fold = el?.closest("details");
      if (fold) fold.open = true;
      el?.scrollIntoView();
      el?.focus({ preventScroll: true });
    };
    const openAll = () => document.querySelectorAll("details").forEach((d) => (d.open = true));
    if (window.location.hash) openTarget();
    window.addEventListener("hashchange", openTarget);
    window.addEventListener("beforeprint", openAll);
    return () => {
      window.removeEventListener("hashchange", openTarget);
      window.removeEventListener("beforeprint", openAll);
    };
  }, [finished]);

  if (!ready) return <Shell back="/">{null}</Shell>;
  if (!session)
    return (
      <Shell back="/">
        <h1>{t("noReport")}</h1>
        <p className="lead">{t("noReportLine")}</p>
        <Link className="btn btn-main" href={saved ? `/${mode}/session` : `/${mode}`}>
          {t(saved ? (viva ? "continueViva" : "continueInterview") : viva ? "startViva" : "startInterview")}
        </Link>
      </Shell>
    );

  const pack = packs[mode];
  const result = markSession(pack, session);
  const fix = weakest(result.items, 3);
  const { strong, weak } = strongAndWeak(pack, result);
  const title = session.corrections.title?.trim() || pack.title;

  const again = (id: string) => {
    // The question already open keeps what has been written for it.
    if (id !== open) saveSession(startAgain(session, pack, id));
    router.push(`/${mode}/session`);
  };

  const shareScore = async () => {
    const text = `${t(viva ? "yourViva" : "yourInterview")}: ${result.total ?? "–"} / 100. Viva Ready. ${t("practice")}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
    } catch {
      // The student closed the share panel.
    }
  };

  return (
    <Shell back="/" wide>
      {open && (
        <div className="unfinished">
          <p>{t("openAgain", pack.questions.findIndex((q) => q.id === open) + 1)}</p>
          <Link href={`/${mode}/session`}>{t("backToIt")}</Link>
        </div>
      )}
      <section className="front" aria-labelledby="front-title">
        <div className="front-head">
          <div>
            <h1 id="front-title">{t(viva ? "yourViva" : "yourInterview")}</h1>
            <p lang="en">{title}</p>
          </div>
          <p className="total">
            <svg viewBox="0 0 120 90" preserveAspectRatio="none" aria-hidden="true">
              <path d="M74 6C40-2 6 14 5 44s34 42 64 40 48-20 46-44S84 3 44 12" pathLength="1" />
            </svg>
            <b>{result.total ?? "–"}</b>
            <span>{t("outOf")}</span>
          </p>
        </div>
        <MarksGrid result={result} />
        <dl className="verdict">
          {strong && (
            <div>
              <dt>{t("strong")}</dt>
              <dd>{x(strong)}</dd>
            </div>
          )}
          {weak && (
            <div>
              <dt>{t("workOn")}</dt>
              <dd>{x(weak)}</dd>
            </div>
          )}
        </dl>
        {result.counted < 10 && <p className="quiet">{t("countedFrom", result.counted)}</p>}
        <p className="quiet">{t("practice")}</p>
      </section>

      <section className="fix" aria-labelledby="fix-title">
        <h2 id="fix-title">{t("fixFirst")}</h2>
        {fix.length === 0 ? (
          <p>{t("allGood")}</p>
        ) : (
          <ol>
            {fix.map((i) => (
              <li key={i.question.id}>
                <a href={`#q-${i.question.id}`}>
                  <span lang={session.askLang === "en" ? "en" : "ta"}>{i.question.ask[session.askLang]}</span>
                  <MarkCircle marks={i.marks} max={i.question.marks} />
                </a>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="every" aria-labelledby="every-title">
        <h2 id="every-title">{t("everyAnswer")}</h2>
        <p className="note">{t("demoMarks")}</p>
        {result.items.map((i) => {
          const marked = <MarkedAnswer mark={i} pack={pack} askLang={session.askLang} onAgain={again} />;
          if (i.verdict !== "good") return <div key={i.question.id}>{marked}</div>;
          return (
            <details key={i.question.id} className="fold">
              <summary>
                <span lang={session.askLang === "en" ? "en" : "ta"}>{i.question.ask[session.askLang]}</span>
                <span className="fold-good">
                  <MarkCircle marks={i.marks} max={i.question.marks} />
                </span>
              </summary>
              {marked}
            </details>
          );
        })}
      </section>

      <section className="after">
        {viva && <p>{t("startInterviewLine")}</p>}
        <Link className="btn btn-main" href={viva ? "/interview" : "/viva"}>
          {t(viva ? "startInterview" : "startViva")}
        </Link>
        <div className="after-more">
          <button type="button" className="btn btn-line" onClick={() => window.print()}>
            {t("download")}
          </button>
          <button type="button" className="btn btn-line" onClick={shareScore}>
            {t("shareScore")}
          </button>
          <Link className="btn btn-line" href={`/${mode}/check`}>
            {t("newSession")}
          </Link>
        </div>
        <p role="status" className="quiet" lang={ui}>
          {copied ? t("copied") : ""}
        </p>
      </section>
    </Shell>
  );
}
