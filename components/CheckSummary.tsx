"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { packs } from "@/content";
import { newSession } from "@/lib/session";
import { saveSession } from "@/lib/store";
import type { AskLang, Level, Mode, Style } from "@/lib/types";
import { askLangs, leadIns, styles, useWords } from "@/lib/words";
import { Dock, Shell } from "./Shell";

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="segments">
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} checked={o.id === value} onChange={() => onChange(o.id)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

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

  return (
    <Shell back={`/${mode}`}>
      <h1>{t("checkTitle")}</h1>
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
        <button
          type="button"
          className="btn btn-main"
          onClick={() => {
            saveSession(newSession(mode, { level, style, askLang, corrections }));
            router.push(`/${mode}/session`);
          }}
        >
          {t("ask3")}
        </button>
      </Dock>
    </Shell>
  );
}
