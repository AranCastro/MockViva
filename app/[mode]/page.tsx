import { AddFile } from "@/components/AddFile";
import type { Mode } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  return <AddFile mode={(await params).mode as Mode} />;
}
