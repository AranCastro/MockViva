"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { packs } from "@/content";
import { fileProblem } from "@/lib/file-check";
import type { Mode } from "@/lib/types";
import { type WordKey, useWords } from "@/lib/words";
import { ClosedFile } from "./OpenReport";
import { Dock, Shell } from "./Shell";

const size = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export function AddFile({ mode }: { mode: Mode }) {
  const { t } = useWords();
  const viva = mode === "viva";
  const pack = packs[mode];
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<{ name: string; size: number; problem: WordKey | null } | null>(null);

  return (
    <Shell back="/">
      <h1>{t(viva ? "addReport" : "addResume")}</h1>

      <div className="bound">
        <ClosedFile kind={viva ? "report" : "resume"} title="Flood mapping of the lower Adyar basin" />
        <div>
          <p className="bound-title">{t(viva ? "sampleReport" : "sampleResume")}</p>
          <p lang="en">{pack.title}</p>
          <p className="quiet">{t(viva ? "sampleReportMeta" : "sampleResumeMeta")}</p>
        </div>
      </div>
      <p className="note">{t("demoNote")}</p>

      <section className="own" aria-labelledby="own-title">
        <h2 id="own-title">{t("ownFile")}</h2>
        <div aria-live="polite">
          {file && (
            <div className={file.problem ? "file file-bad" : "file"}>
              <p className="file-name">
                {file.name} <span className="quiet">{size(file.size)}</span>
              </p>
              <p>{t(file.problem ?? "fileOk")}</p>
            </div>
          )}
        </div>
        <input
          ref={input}
          id="file"
          className="hidden-input"
          type="file"
          tabIndex={-1}
          aria-hidden="true"
          accept=".pdf,.doc,.docx,application/pdf"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setFile({ name: f.name, size: f.size, problem: fileProblem(f) });
            e.target.value = "";
          }}
        />
        <button type="button" className="btn btn-line" onClick={() => input.current?.click()}>
          {t(file ? "changeFile" : "checkFile")}
        </button>
        <p className="quiet">{t("fileRule")}</p>
      </section>

      <Dock>
        <Link className="btn btn-main" href={`/${mode}/check`}>
          {t(viva ? "useSampleReport" : "useSampleResume")}
        </Link>
      </Dock>
    </Shell>
  );
}
