"use client";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { deleteAnswers, setUi, useApp } from "@/lib/store";
import { useWords } from "@/lib/words";

export function LanguageSwitch() {
  const { ui } = useWords();
  return (
    <div className="lang" role="group" aria-label="Language / மொழி">
      <button type="button" lang="ta" aria-pressed={ui === "ta"} onClick={() => setUi("ta")}>
        தமிழ்
      </button>
      <button type="button" lang="en" aria-pressed={ui === "en"} onClick={() => setUi("en")}>
        English
      </button>
    </div>
  );
}

function DeleteAnswers() {
  const { t } = useWords();
  const { sessions } = useApp();
  const [asking, setAsking] = useState(false);
  const [gone, setGone] = useState(false);
  const any = Object.keys(sessions).length > 0;

  if (!any) return gone ? <p role="status">{t("deleted")}</p> : null;
  if (!asking)
    return (
      <button type="button" className="link" onClick={() => setAsking(true)}>
        {t("deleteMine")}
      </button>
    );
  return (
    <div role="group" aria-labelledby="delete-ask">
      <p id="delete-ask">{t("deleteSure")}</p>
      <button
        type="button"
        className="link"
        onClick={() => {
          deleteAnswers();
          setAsking(false);
          setGone(true);
        }}
      >
        {t("deleteYes")}
      </button>
      <button type="button" className="link" onClick={() => setAsking(false)}>
        {t("deleteNo")}
      </button>
    </div>
  );
}

export function Shell({
  children,
  back,
  wide,
  home,
}: {
  children: ReactNode;
  /** Address for the back link. The home screen has none. */
  back?: string;
  wide?: boolean;
  home?: boolean;
}) {
  const { ui, t } = useWords();
  useEffect(() => {
    document.documentElement.lang = ui;
  }, [ui]);
  return (
    <div className={`shell${wide ? " shell-wide" : ""}${home ? " shell-home" : ""}`}>
      <header className="top">
        {back ? (
          <Link className="back" href={back}>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            {t("back")}
          </Link>
        ) : (
          <span className="brand">
            Viva Ready <small>{t("demo")}</small>
          </span>
        )}
        <LanguageSwitch />
      </header>
      <main>{children}</main>
      <footer className="foot">
        <p>{t("footer")}</p>
        <DeleteAnswers />
      </footer>
    </div>
  );
}

/** The one main action of a screen, held near the thumb on a phone. */
export const Dock = ({ children }: { children: ReactNode }) => <div className="dock">{children}</div>;
