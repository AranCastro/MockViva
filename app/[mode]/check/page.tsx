import { CheckSummary } from "@/components/CheckSummary";
import type { Mode } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  return <CheckSummary mode={(await params).mode as Mode} />;
}
