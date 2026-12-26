import { LiveSession } from "@/components/LiveSession";
import type { Mode } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  return <LiveSession mode={(await params).mode as Mode} />;
}
