import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminUnwrappedClient } from "@/components/unwrapped/AdminUnwrappedClient";

export const metadata: Metadata = {
  title: "The People Behind the Progress · 2026 Unwrapped | NextWave Global",
  description:
    "Celebrating the amazing administrators who have contributed to building NextWave Global.",
  robots: { index: false, follow: false },
};

export default function TeamUnwrappedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <AdminUnwrappedClient />
    </Suspense>
  );
}
