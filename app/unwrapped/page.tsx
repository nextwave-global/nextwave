import type { Metadata } from "next";
import { PublicUnwrappedClient } from "@/components/unwrapped/PublicUnwrappedClient";
import { PUBLIC_UNWRAPPED_2026 } from "@/lib/unwrapped-data";

export const metadata: Metadata = {
  title: "2026 Unwrapped | NextWave Global",
  description: PUBLIC_UNWRAPPED_2026.tagline,
};

export default function UnwrappedPage() {
  return <PublicUnwrappedClient data={PUBLIC_UNWRAPPED_2026} />;
}
