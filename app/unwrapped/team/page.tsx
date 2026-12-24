import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminUnwrappedClient } from "@/components/unwrapped/AdminUnwrappedClient";

export const metadata: Metadata = {
  title: "Admin Circle · 2026 Unwrapped | Nextwave Global",
  robots: { index: false, follow: false },
};

export default function TeamUnwrappedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <AdminUnwrappedClient />
    </Suspense>
  );
}
