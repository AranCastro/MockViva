import { MarkedReport } from "@/components/MarkedReport";
import type { Mode } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  return <MarkedReport mode={(await params).mode as Mode} />;
}
