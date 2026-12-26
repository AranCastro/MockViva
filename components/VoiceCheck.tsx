"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { speakLang } from "@/lib/session";
import { useCanListen, useListen } from "@/lib/speech";
import { saveSession } from "@/lib/store";
import type { Mode } from "@/lib/types";
import { speakLangs, useWords } from "@/lib/words";
import { Choice } from "./Choice";
import { MicIcon } from "./MicIcon";
import { Listening, MicProblem } from "./MicParts";
import { Dock, Shell } from "./Shell";
import { useSession } from "./useSession";

/** Asks for the microphone before the first question, and proves that it hears the student. */
export function VoiceCheck({ mode }: { mode: Mode }) {
  const { t } = useWords();
  const { session } = useSession(mode);
  const router = useRouter();
  const canListen = useCanListen();
  const [heard, setHeard] = useState("");
  const lang = session ? speakLang(session) : "en";
  const { listening, asking, finishing, allowed, problem, start, stop, cancel } = useListen(lang, setHeard);

  if (!session) return <Shell back="/">{null}</Shell>;
  const fresh = session.index === 0 && Object.keys(session.turns).length === 0;
  const back = fresh ? `/${mode}/check` : "/";
  const begin = (voice: boolean) => {
    cancel();
    saveSession({ ...session, voice });
    router.push(`/${mode}/session`);
  };
  const test = () => {
    setHeard("");
    start();
  };
  // Once it is allowed, a second session need not test it again.
  const works = !listening && !problem && (heard !== "" || allowed);
  const go = t(fresh ? "ask3" : "resume");

  if (!canListen)
    return (
      <Shell back={back}>
        <h1>{t("readyTitle")}</h1>
        <p className="lead">{t("noVoice")}</p>
        <Dock>
          <button type="button" className="btn btn-main" onClick={() => begin(false)}>
            {t("willType")}
          </button>
        </Dock>
      </Shell>
    );

  return (
    <Shell back={back}>
      <h1>{t("readyTitle")}</h1>
      <p className="lead">{t("readyLine")}</p>

      <Choice
        legend={t("speakIn")}
        name="speak"
        options={speakLangs}
        value={lang}
        onChange={(speakLang) => {
          cancel();
          setHeard("");
          saveSession({ ...session, speakLang });
        }}
      />

      <div className="mic">
        <p>{t("micSay")}</p>
        <div className="mic-heard ruled" aria-live="polite">
          {heard ? (
            <p>
              <span className="quiet">{t("micHeard")}</span> &ldquo;{heard}&rdquo;
            </p>
          ) : listening && !asking && !finishing ? (
            <Listening />
          ) : (
            <p className="quiet">{t("micWords")}</p>
          )}
        </div>
        <div className="help" role="status">
          {finishing ? <p>{t("finishing")}</p> : problem ? <MicProblem problem={problem} /> : (asking || !allowed) && <p>{t("micAsking")}</p>}
        </div>
        <p className="note">{t("voicePrivacy")}</p>
      </div>

      <Dock>
        {works ? (
          <button type="button" className="btn btn-main" onClick={() => begin(true)}>
            {go}
          </button>
        ) : (
          <button type="button" className="btn btn-main" aria-disabled={finishing} onClick={listening ? stop : test}>
            {!listening && <MicIcon />}
            {t(listening ? "stop" : problem ? "micAgain" : allowed ? "micTest" : "micAllow")}
          </button>
        )}
        <div className="dock-more">
          {works && (
            <button type="button" className="link" onClick={test}>
              {t(heard ? "micAgain" : "micTest")}
            </button>
          )}
          <button type="button" className="link" onClick={() => begin(false)}>
            {t("willType")}
          </button>
        </div>
      </Dock>
    </Shell>
  );
}
