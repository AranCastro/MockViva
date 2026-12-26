import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MODES } from "@/lib/types";

export const dynamicParams = false;
export const generateStaticParams = () => MODES.map((mode) => ({ mode }));

export async function generateMetadata({ params }: { params: Promise<{ mode: string }> }): Promise<Metadata> {
  return { title: (await params).mode === "viva" ? "Mock Viva" : "Mock Interview" };
}

export default function ModeLayout({ children }: { children: ReactNode }) {
  return children;
}
