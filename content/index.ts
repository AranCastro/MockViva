import type { Mode, Pack } from "@/lib/types";
import { keepSuffixes } from "@/lib/tamil";
import { interview } from "./interview";
import { viva } from "./viva";

/** Ready for the screen: Tamil suffixes stay on the same line as their English word. */
export const packs: Record<Mode, Pack> = keepSuffixes({ viva, interview });
