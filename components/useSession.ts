"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp, useReady } from "@/lib/store";
import type { Mode, Session } from "@/lib/types";

/** The saved session, or null while loading. Without one, the student goes to the start. */
export function useSession(mode: Mode, redirect = true): { session: Session | null; ready: boolean } {
  const ready = useReady();
  const session = useApp().sessions[mode] ?? null;
  const router = useRouter();
  const lost = ready && !session && redirect;
  useEffect(() => {
    if (lost) router.replace(`/${mode}`);
  }, [lost, mode, router]);
  return { session: ready ? session : null, ready };
}
