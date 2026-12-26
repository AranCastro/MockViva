"use client";
import { useEffect, useState } from "react";
import type { Mode } from "@/lib/types";
import { useWords } from "@/lib/words";

const THINK_SECONDS = 30;

/** Half a minute to think, with a shape for the answer. The plan stays while the student speaks. */
export function ThinkPlan({ mode, over, paused, onOver }: { mode: Mode; over: boolean; paused: boolean; onOver: () => void }) {
  const { t } = useWords();
  const [left, setLeft] = useState(THINK_SECONDS);
  const running = !over && !paused && left > 0;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      setLeft(left - 1);
      if (left === 1) onOver();
    }, 1000);
    return () => clearTimeout(id);
  }, [running, left, onOver]);

  const viva = mode === "viva";
  return (
    <section className="plan" aria-labelledby="plan-title">
      <h2 id="plan-title">{t("plan")}</h2>
      {!over && (
        <span className="plan-time" aria-hidden="true">
          0:{String(left).padStart(2, "0")}
        </span>
      )}
      <ol className="steps">
        <li>{t("plan1")}</li>
        <li>{t(viva ? "plan2Viva" : "plan2Interview")}</li>
        <li>{t(viva ? "plan3Viva" : "plan3Interview")}</li>
      </ol>
      {!over && <i className="plan-line" style={{ transform: `scaleX(${left / THINK_SECONDS})` }} />}
    </section>
  );
}
