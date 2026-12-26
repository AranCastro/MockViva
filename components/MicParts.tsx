"use client";
import type { ListenProblem } from "@/lib/speech";
import { useWords, type WordKey } from "@/lib/words";

export function Listening() {
  const { t } = useWords();
  return (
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
  );
}

const lines: Record<ListenProblem, WordKey> = {
  blocked: "micBlocked",
  nomic: "micNone",
  nolang: "micNoLang",
  offline: "noNet",
  unheard: "unheard",
};

/** What went wrong and what to do about it. */
export function MicProblem({ problem }: { problem: ListenProblem }) {
  const { t } = useWords();
  return (
    <>
      <p>{t(lines[problem])}</p>
      {problem === "blocked" && (
        <ol className="steps">
          <li>{t("micStep1")}</li>
          <li>{t("micStep2")}</li>
          <li>{t("micStep3")}</li>
        </ol>
      )}
    </>
  );
}
