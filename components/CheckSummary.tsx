"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { packs } from "@/content";
import { newSession, reportOf } from "@/lib/session";
import { saveSession, useApp, useReady } from "@/lib/store";
import type { AskLang, Level, Mode, Style } from "@/lib/types";
import { askLangs, leadIns, styles, useWords } from "@/lib/words";
import { Choice } from "./Choice";
import { Dock, Shell } from "./Shell";

export function CheckSummary({ mode }: { mode: Mode }) {
  const { t, x, ui } = useWords();
  const router = useRouter();
  const pack = packs[mode];
  const viva = mode === "viva";
  const [level, setLevel] = useState<Level>(pack.defaultLevel);
  const [style, setStyle] = useState<Style>("normal");
  const [chosenLang, setAskLang] = useState<AskLang | null>(null);
  const askLang = chosenLang ?? (ui === "ta" ? "tg" : "en");
  const [corrections, setCorrections] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);

  const example = pack.questions.find((q) => q.id === (viva ? "why-rf" : "python"))!;
  const lead = leadIns[style][askLang];

  // Starting again replaces the saved session, so say so and offer to continue it.
  const old = useApp().sessions[mode];
  const saved = useReady() ? old : undefined;
  const report = saved && reportOf(saved);
  const begun = saved && !report && (saved.index > 0 || Object.keys(saved.turns).length > 0 || Boolean(saved.draft?.text.trim()));
  const begin = () => {
    saveSession(newSession(mode, { level, style, askLang, corrections }));
    router.push(`/${mode}/ready`);
  };

  return (
    <Shell back={`/${mode}`}>
      <h1>{t("checkTitle")}</h1>
      {begun ? (
        <div className="unfinished">
          <h2>{t("unfinished", saved.index + 1)}</h2>
          <p>{t("unfinishedLine")}</p>
        </div>
      ) : (
        report && <p className="unfinished">{t("replacesReport")}</p>
      )}
      <p className="lead">{t("checkLine")}</p>

      <dl className="summary">
        {pack.summary.map((f) => {
          const value = corrections[f.id] ?? f.value;
          const label = x(f.label);
          return (
            <div key={f.id}>
              <dt id={`f-${f.id}`}>{label}</dt>
              <dd lang="en">
                {editing === f.id ? (
                  <textarea
                    autoFocus
                    rows={3}
                    aria-labelledby={`f-${f.id}`}
                    value={value}
                    onChange={(e) => setCorrections({ ...corrections, [f.id]: e.target.value })}
                  />
                ) : (
                  value || f.value
                )}
              </dd>
              <dd>
                <button
                  type="button"
                  className="link"
                  aria-label={`${t(editing === f.id ? "done" : "edit")}: ${label}`}
                  onClick={() => setEditing(editing === f.id ? null : f.id)}
                >
                  {t(editing === f.id ? "done" : "edit")}
                </button>
              </dd>
            </div>
          );
        })}
      </dl>

      <Choice
        legend={t(viva ? "level" : "round")}
        name="level"
        options={pack.levels.map((l) => ({ id: l.id, label: x(l.label) }))}
        value={level}
        onChange={setLevel}
      />
      <Choice
        legend={t(viva ? "examinerStyle" : "interviewerStyle")}
        name="style"
        options={styles.map((s) => ({ id: s.id, label: x(s.label) }))}
        value={style}
        onChange={setStyle}
      />
      <Choice legend={t("askLang")} name="lang" options={askLangs} value={askLang} onChange={setAskLang} />

      <div className="sounds">
        <p>{t("soundsLike")}</p>
        <blockquote aria-live="polite" lang={askLang === "en" ? "en" : "ta"}>
          {lead} {example.ask[askLang]}
        </blockquote>
        <p className="quiet">{t("answerAny")}</p>
      </div>
      <p className="note">{t("oneSet")}</p>

      <Dock>
        {begun ? (
          <>
            <button type="button" className="btn btn-main" onClick={() => router.push(`/${mode}/session`)}>
              {t("goOnAt", saved.index + 1)}
            </button>
            <div className="dock-more">
              <button type="button" className="link" onClick={begin}>
                {t("restart")}
              </button>
            </div>
          </>
        ) : (
          <button type="button" className="btn btn-main" onClick={begin}>
            {t("resume")}
          </button>
        )}
      </Dock>
    </Shell>
  );
}
