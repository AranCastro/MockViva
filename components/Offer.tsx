"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { packs } from "@/content";
import { markQuestion, share } from "@/lib/marking";
import { FREE_QUESTIONS } from "@/lib/session";
import { saveSession } from "@/lib/store";
import type { Mode } from "@/lib/types";
import { useWords } from "@/lib/words";
import { MarkedAnswer } from "./MarkedAnswer";
import { Dock, Shell } from "./Shell";
import { useSession } from "./useSession";

export function Offer({ mode }: { mode: Mode }) {
  const { t } = useWords();
  const { session } = useSession(mode);
  const router = useRouter();
  const early = session && !session.finished && session.index < FREE_QUESTIONS;
  useEffect(() => {
    if (early) router.replace(`/${mode}/session`);
  }, [early, mode, router]);
  if (!session || early) return <Shell back="/">{null}</Shell>;

  const pack = packs[mode];
  const [first] = pack.questions
    .slice(0, FREE_QUESTIONS)
    .map((q) => markQuestion(q, session.turns[q.id]))
    .sort((a, b) => share(a) - share(b));

  return (
    <Shell back="/">
      <h1>{t("firstRemark")}</h1>
      <p className="lead">{t("firstRemarkLine")}</p>
      <MarkedAnswer mark={first} pack={pack} askLang={session.askLang} level="h2" />

      <ul className="prices">
        <li>
          <strong>{t("packOne")}</strong>
          <span className="price">₹99</span>
          <span>{t("packOneLine")}</span>
        </li>
        <li>
          <strong>{t("packThree")}</strong>
          <span className="price">₹199</span>
          <span>{t("packThreeLine")}</span>
        </li>
      </ul>
      <p className="quiet">{t("noPlan")}</p>
      <p className="note">{t("demoFree")}</p>

      <Dock>
        <button
          type="button"
          className="btn btn-main"
          onClick={() => {
            saveSession({ ...session, unlocked: true });
            router.push(`/${mode}/session`);
          }}
        >
          {t("goOn")}
        </button>
      </Dock>
    </Shell>
  );
}
