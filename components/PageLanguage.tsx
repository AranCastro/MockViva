"use client";
import { useEffect } from "react";
import { useApp } from "@/lib/store";

/** Tells screen readers which language the page is in, on every screen. */
export function PageLanguage() {
  const { ui } = useApp();
  useEffect(() => {
    document.documentElement.lang = ui;
  }, [ui]);
  return null;
}
