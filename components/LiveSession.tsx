"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { packs } from "@/content";
import { answer, cancelAgain, currentQuestion, dontKnow, lastTime, needsUnlock, notHeard, skip, speakLang } from "@/lib/session";
import { useCanListen, useListen, useSpeak } from "@/lib/speech";
import { saveSession } from "@/lib/store";
import type { AskLang, Mode, Session } from "@/lib/types";
import { leadIns, useWords } from "@/lib/words";
import { Leaf } from "./Leaf";
import { MicIcon } from "./MicIcon";
import { Listening, MicProblem } from "./MicParts";
import { Sheet } from "./Sheet";
import { SourceSheet } from "./SourceSheet";
import { ThinkPlan } from "./ThinkPlan";
import { useSession } from "./useSession";

/** Shorter than the time it takes to read the new button. */
const DOUBLE_TAP_MS = 700;

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function LiveSession({ mode }: { mode: Mode }) {
  const { session } = useSession(mode);
  const router = useRouter();
  const go = !session ? null : session.finished ? `report${session.backTo ? `#q-${session.backTo}` : ""}` : needsUnlock(session) ? "unlock" : null;
  useEffect(() => {
    if (go) router.replace(`/${mode}/${go}`);
  }, [go, mode, router]);

  // The page turns when the question changes, not when the session opens.
  const now = session && !go ? currentQuestion(session, packs[mode]).id : null;
  const [[from, on], setSeen] = useState<[string | null, string | null]>([null, null]);
  if (now && now !== on) setSeen([on, now]);

  if (!session || go) return <div className="desk" aria-busy="true" />;
  const q = currentQuestion(session, packs[mode]);
  // A new key for each prompt clears the answer box and the microphone.
  return <Asking key={`${q.id}-${session.prompt}`} session={session} mode={mode} turned={from !== null && from !== q.id} />;
}

function Asking({ session, mode, turned }: { session: Session; mode: Mode; turned: boolean }) {
  const { t, x, ui } = useWords();
  const router = useRouter();
  const pack = packs[mode];
  const q = currentQuestion(session, pack);
  const page = pack.pages.find((p) => p.id === q.pageId)!;

  const [lang, setLang] = useState<AskLang>(session.askLang);
  // An answer not given yet is kept with the session, so leaving or reloading does not lose it.
  const at = `${q.id}-${session.prompt}`;
  const [text, setText] = useState(session.draft?.at === at ? session.draft.text : "");
  const [emptyTap, setEmptyTap] = useState(false);
  const [spoke, setSpoke] = useState(session.voice && text !== "");
  const [think, setThink] = useState<"no" | "yes" | "over">("no");
  const [showPage, setShowPage] = useState(false);
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(session.seconds);

  const canListen = useCanListen();
  const voice = session.voice && canListen;
  const { listening, asking, finishing, allowed, silent, problem, start, stop, cancel } = useListen(speakLang(session), (heard) => write(heard));
  const { canSpeak, speak, hush } = useSpeak();
  const heading = useRef<HTMLHeadingElement>(null);
  const help = useRef<HTMLDivElement>(null);
  const old = lastTime(session, pack);

  const main = q.ask[lang];
  const prompt =
    session.prompt === "followup"
      ? q.followUp[lang]
      : session.prompt === "conflict" && q.conflict
        ? q.conflict.ask[lang]
        : main;
  const lead = session.prompt === "question" ? leadIns[session.style][lang] : "";
  const tamil = lang !== "en";
  const speakable = canSpeak(lang);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [paused]);

  // In a spoken session the examiner speaks first.
  const spokenOnce = useRef(false);
  useEffect(() => {
    if (!voice || !speakable || spokenOnce.current) return;
    spokenOnce.current = true;
    speak(`${lead} ${prompt}`, lang);
  }, [voice, speakable, speak, lead, prompt, lang]);

  // "Listening" and any problem must be seen above the button.
  useEffect(() => {
    if (listening || problem) help.current?.scrollIntoView({ block: "nearest" });
  }, [listening, finishing, problem]);

  // "Tap when finished" turns into "Give this answer". A second tap in a hurry must not give it.
  const stoppedAt = useRef(0);
  useEffect(() => {
    if (!listening) return;
    return () => {
      stoppedAt.current = performance.now();
    };
  }, [listening]);

  const thought = useCallback(() => setThink((v) => (v === "yes" ? "over" : v)), []);

  const write = (words: string) => {
    setText(words);
    saveSession({ ...session, draft: { at, text: words }, seconds });
  };

  const move = (next: Session) => {
    cancel();
    hush();
    saveSession({ ...next, draft: undefined, seconds });
  };

  const give = () => {
    if (stoppedAt.current && performance.now() - stoppedAt.current < DOUBLE_TAP_MS) return;
    if (!text.trim()) return setEmptyTap(true);
    move(answer(session, pack, text));
  };

  const listen = (already: string) => {
    hush();
    spokenOnce.current = true;
    if (!session.voice) saveSession({ ...session, voice: true, seconds });
    thought();
    setSpoke(true);
    setEmptyTap(false);
    start(already); // The old words stay until new ones are heard.
  };

  const pause = () => {
    stop();
    hush();
    setPaused(true);
    saveSession({ ...session, seconds });
  };

  const label =
    session.prompt === "followup" || session.prompt === "conflict"
      ? t("followUp")
      : t(mode === "viva" ? "examiner" : "interviewer");

  return (
    <div className="desk">
      <header className="desk-top">
        <p className="count">{t("atQuestion", session.index + 1)}</p>
        <p className="clock">
          <span className="sr">{ui === "ta" ? "நேரம்" : "Time"} </span>
          {clock(seconds)}
        </p>
        <button type="button" className="link" onClick={pause}>
          {t("pause")}
        </button>
        <ol className="ticks" aria-hidden="true">
          {pack.questions.map((p, i) => (
            <li key={p.id} className={i < session.index ? "past" : i === session.index ? "now" : ""} />
          ))}
        </ol>
      </header>

      <aside className="desk-page" aria-label={x(page.label)}>
        <div className="desk-paper">
          <SourceSheet page={page} quote={q.quote} />
          {turned && <Leaf />}
        </div>
      </aside>

      <main className="desk-ask">
        {turned && (
          <div className="desk-turn">
            <Leaf />
          </div>
        )}
        {session.prompt === "hint" && (
          <p className="hint" role="status">
            <strong>{t("hint")}</strong> {x(q.hint)}
          </p>
        )}
        <div className="ask-tools">
          <p className="who">{label}</p>
          {speakable && (
            <button
              type="button"
              className="link"
              // An open microphone would write the examiner's words into the answer.
              aria-disabled={listening}
              onClick={() => !listening && speak(prompt, lang)}
            >
              {t("repeat")}
            </button>
          )}
          <button
            type="button"
            className="link"
            lang={lang === "ta" ? "en" : "ta"}
            onClick={() => {
              hush();
              setLang(lang === "ta" ? "en" : "ta");
            }}
          >
            {t(lang === "ta" ? "inEnglish" : "inTamil")}
          </button>
        </div>
        <h1 ref={heading} tabIndex={-1} lang={tamil ? "ta" : "en"} className="ask">
          {lead} {prompt}
        </h1>
        <button type="button" className="see-page" onClick={() => setShowPage(true)}>
          <span className="see-label">{x(page.see)}</span>
          <span className="see-quote" lang="en">
            {q.quote}
          </span>
        </button>
        {old && (old.conflict || old.missed.length > 0) && (
          <section className="plan" aria-labelledby="last-title">
            <h2 id="last-title">{t(old.conflict ? "lastWrong" : "lastTime")}</h2>
            <ul className="steps">
              {old.conflict && q.conflict ? (
                <li>{x(q.conflict.remark)}</li>
              ) : (
                old.missed.map((p) => <li key={p.label.en}>{x(p.label)}</li>)
              )}
            </ul>
          </section>
        )}
        {think !== "no" && <ThinkPlan mode={mode} over={think === "over"} paused={paused} onOver={thought} />}
        <div className="answer">
          <div className="answer-head">
            <label htmlFor="answer">{t("yourAnswer")}</label>
            {canListen && !voice && !listening && !text.trim() && (
              <button type="button" className="link" onClick={() => listen("")}>
                {t("useVoice")}
              </button>
            )}
          </div>
          <textarea
            id="answer"
            className="ruled"
            rows={4}
            value={text}
            readOnly={listening}
            aria-describedby="answer-help"
            placeholder={t(voice ? "speakHere" : "typeHere")}
            onChange={(e) => {
              write(e.target.value);
              setEmptyTap(false);
              thought();
            }}
          />
          <div id="answer-help" ref={help} className="help" aria-live="polite">
            {finishing ? (
              <p>{t("finishing")}</p>
            ) : listening ? (
              asking ? (
                !allowed && <p>{t("micAsking")}</p>
              ) : silent ? (
                <p>{t("silent")}</p>
              ) : (
                <Listening />
              )
            ) : problem ? (
              <>
                <MicProblem problem={problem} />
                {problem === "unheard" && !text.trim() && !session.again && (
                  <button type="button" className="link" onClick={() => move(notHeard(session, pack))}>
                    {t("leaveUnmarked")}
                  </button>
                )}
              </>
            ) : emptyTap ? (
              <p>{t("empty")}</p>
            ) : spoke && text ? (
              <p>{t("checkHeard")}</p>
            ) : (
              think === "over" && !text && <p>{t("planOver")}</p>
            )}
          </div>
        </div>

        <div className="dock">
          {listening ? (
            <button type="button" className="btn btn-main" aria-disabled={finishing} onClick={stop}>
              {t("stop")}
            </button>
          ) : voice && !text.trim() ? (
            <button type="button" className="btn btn-main" onClick={() => listen("")}>
              <MicIcon />
              {t("speak")}
            </button>
          ) : (
            <button type="button" className="btn btn-main" onClick={give}>
              {t("give")}
            </button>
          )}
          <div className="dock-more">
            {voice && !listening && text.trim() && (
              <>
                <button type="button" className="link" onClick={() => listen(text)}>
                  {t("speakMore")}
                </button>
                <button type="button" className="link" onClick={() => listen("")}>
                  {t("startOver")}
                </button>
              </>
            )}
            {think === "no" && !listening && !text.trim() && (
              <button type="button" className="link" onClick={() => setThink("yes")}>
                {t("thinkFirst")}
              </button>
            )}
            {!text.trim() && !session.again && (
              <button type="button" className="link" onClick={() => move(dontKnow(session, pack))}>
                {t("dontKnow")}
              </button>
            )}
            {session.again ? (
              <button type="button" className="link" onClick={() => move(cancelAgain(session))}>
                {t("keepOld")}
              </button>
            ) : (
              <button type="button" className="link" onClick={() => move(skip(session, pack))}>
                {t("skip")}
              </button>
            )}
          </div>
        </div>
      </main>

      <Sheet open={showPage} onClose={() => setShowPage(false)} label={x(page.label)}>
        <SourceSheet page={page} quote={q.quote} />
      </Sheet>
      <Sheet open={paused} onClose={() => setPaused(false)} label={t("paused")} closeLabel={t("resume")}>
        <h2>{t("paused")}</h2>
        <p>{t("pausedLine")}</p>
        {canListen && (
          <button type="button" className="btn btn-line" onClick={() => router.push(`/${mode}/ready`)}>
            {t("changeVoice")}
          </button>
        )}
        <button type="button" className="btn btn-line" onClick={() => router.push("/")}>
          {t("leave")}
        </button>
      </Sheet>
    </div>
  );
}
