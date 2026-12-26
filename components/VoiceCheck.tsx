"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCanListen, useListen } from "@/lib/speech";
import { saveSession } from "@/lib/store";
import type { Mode } from "@/lib/types";
import { useWords } from "@/lib/words";
import { MicIcon } from "./MicIcon";
import { Dock, Shell } from "./Shell";
import { useSession } from "./useSession";

export function VoiceCheck({ mode }: { mode: Mode }) {
  const { t } = useWords();
  const { session } = useSession(mode);
  const router = useRouter();
  const canListen = useCanListen();
  const [heard, setHeard] = useState("");
  const { listening, problem, start, stop, cancel } = useListen(session?.askLang ?? "en", setHeard);

  if (!session) return <Shell back="/">{null}</Shell>;
  const begin = (voice: boolean) => {
    cancel();
    saveSession({ ...session, voice });
    router.push(`/${mode}/session`);
  };
  const works = heard !== "" && !listening;

  return (
    <Shell back="/">
      <h1>{t("readyTitle")}</h1>
      <p className="lead">{t("readyLine")}</p>

      {canListen ? (
        <div className="mic">
          <p>{t("micSay")}</p>
          <div className="mic-heard ruled" aria-live="polite">
            {listening && !heard && (
              <p className="listening">
                <span className="bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                {t("listening")}
              </p>
            )}
            {!listening && !heard && !problem && <p className="quiet">{t("micWords")}</p>}
            {heard && (
              <p>
                <span className="quiet">{t("micHeard")}</span> &ldquo;{heard}&rdquo;
              </p>
            )}
            {problem && (
              <p>{t(problem === "blocked" ? "micBlocked" : problem === "offline" ? "noNet" : "unheard")}</p>
            )}
          </div>
          <p className="note">{t("voicePrivacy")}</p>
        </div>
      ) : (
        <p className="note">{t("noVoice")}</p>
      )}

      <Dock>
        {!canListen ? (
          <button type="button" className="btn btn-main" onClick={() => begin(false)}>
            {t("willType")}
          </button>
        ) : (
          <>
            {works ? (
              <button type="button" className="btn btn-main" onClick={() => begin(true)}>
                {t("micGood")}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-main"
                onClick={() => {
                  if (listening) return stop();
                  setHeard("");
                  start();
                }}
              >
                {!listening && <MicIcon />}
                {t(listening ? "stop" : "micTest")}
              </button>
            )}
            <div className="dock-more">
              <button type="button" className="link" onClick={() => begin(false)}>
                {t("willType")}
              </button>
            </div>
          </>
        )}
      </Dock>
    </Shell>
  );
}
