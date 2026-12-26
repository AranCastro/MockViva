"use client";
import type { ReactNode } from "react";
import type { SourcePage } from "@/lib/types";
import { useWords } from "@/lib/words";

export function Quoted({ text, quote, className }: { text: string; quote: string; className: string }) {
  const at = text.indexOf(quote);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className={className}>{quote}</mark>
      {text.slice(at + quote.length)}
    </>
  );
}

/**
 * A page of the student's own file. With a remark, it becomes a marked page:
 * the remark sits below the quoted words on a phone, and in the margin on a computer.
 */
export function SourceSheet({
  page,
  quote,
  pen = "find",
  remark,
  excerpt,
}: {
  page: SourcePage;
  quote: string;
  pen?: "find" | "red" | "blue";
  remark?: ReactNode;
  /** Show only the lines around the quoted one. */
  excerpt?: boolean;
}) {
  const { x, ui } = useWords();
  const hit = page.body.findIndex((b) => b.includes(quote));
  const lines = page.body.map((text, i) => ({ text, i }));
  const shown = excerpt && page.kind === "lines" ? lines.filter(({ i }) => Math.abs(i - hit) <= 1) : lines;

  return (
    <div className={`sheet sheet-${page.kind}${remark ? " sheet-marked" : ""}`} lang="en">
      <p className="running">
        <span lang={ui}>{x(page.label)}</span>
        <span>{page.heading}</span>
      </p>
      <div className="sheet-body" style={{ gridTemplateRows: `repeat(${shown.length}, auto)` }}>
        {shown.map(({ text, i }, row) => (
          <div className="row" key={i} style={{ "--row": row + 1 } as React.CSSProperties}>
            {page.kind === "lines" && <span className="line-no">{i + 1}</span>}
            <p>
              {i === hit ? <Quoted text={text} quote={quote} className={`pen pen-${pen}`} /> : text}
            </p>
            {i === hit && remark}
          </div>
        ))}
      </div>
      {page.folio && (
        <p className="folio" aria-hidden="true">
          {page.folio}
        </p>
      )}
    </div>
  );
}
