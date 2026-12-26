"use client";
import Link from "next/link";
import { useWords } from "@/lib/words";
import { Shell } from "./Shell";

export function NotFound() {
  const { t } = useWords();
  return (
    <Shell>
      <h1>{t("notFound")}</h1>
      <p className="lead">{t("notFoundLine")}</p>
      <Link className="btn btn-main" href="/">
        {t("goHome")}
      </Link>
    </Shell>
  );
}
