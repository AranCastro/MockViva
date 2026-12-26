import { VoiceCheck } from "@/components/VoiceCheck";
import type { Mode } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  return <VoiceCheck mode={(await params).mode as Mode} />;
}
