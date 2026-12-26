"use client";
import Link from "next/link";
import { packs } from "@/content";
import { markQuestion } from "@/lib/marking";
import { useApp } from "@/lib/store";
import type { Mode, Turn } from "@/lib/types";
import { useWords } from "@/lib/words";
import { MarkedAnswer } from "./MarkedAnswer";
import { Shell } from "./Shell";

const sampleTurn: Turn = {
  answers: ["Software gave that value."],
  followedUp: null,
  hinted: false,
  outcome: "answered",
};
const sampleMark = markQuestion(packs.viva.questions.find((q) => q.id === "accuracy")!, sampleTurn);

export function Home() {
  const { t, ui } = useWords();
  const { sessions } = useApp();

  const saved = (mode: Mode) => {
    const s = sessions[mode];
    if (!s) return null;
    if (s.finished)
      return (
        <Link className="saved" href={`/${mode}/report`}>
          {t("lastReport")}
        </Link>
      );
    return (
      <Link className="saved" href={`/${mode}/session`}>
        {t(mode === "viva" ? "continueViva" : "continueInterview")} ({t("atQuestion", s.index + 1)})
      </Link>
    );
  };

  return (
    <Shell wide>
      <div className="home">
        <div className="book">
          <div className="cover">
            <h1>{t("tagline")}</h1>
            <p>{t("coverLine")}</p>
            <p className="cover-foot">{t("coverFoot")}</p>
          </div>
        </div>

        <nav className="choices" aria-label="Viva Ready">
          <div>
            <Link className="choice choice-main" href="/viva">
              <strong>{t("viva")}</strong>
              <span>{t("vivaLine")}</span>
            </Link>
            {saved("viva")}
          </div>
          <div>
            <Link className="choice" href="/interview">
              <strong>{t("interview")}</strong>
              <span>{t("interviewLine")}</span>
            </Link>
            {saved("interview")}
          </div>
          <p className="free">{t("free")}</p>
        </nav>
      </div>

      <section className="sample" aria-labelledby="sample-title">
        <h2 id="sample-title">{t("sampleTitle")}</h2>
        <p className="lead">{t("sampleLine")}</p>
        <MarkedAnswer mark={sampleMark} pack={packs.viva} askLang={ui === "ta" ? "tg" : "en"} />
        <p className="note">{t("sampleNote")}</p>
      </section>
    </Shell>
  );
}
