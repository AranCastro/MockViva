import { Offer } from "@/components/Offer";
import type { Mode } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  return <Offer mode={(await params).mode as Mode} />;
}
