"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4 text-center">
      <div className="max-w-md">
        <AlertTriangle className="w-12 h-12 text-[#c9a84c] mx-auto mb-5" />
        <h1 className="text-3xl font-black text-white mb-3">
          Something went wrong
        </h1>
        <p className="text-[#b8b0a8] mb-8">
          We hit an unexpected problem. Please try again, and if it keeps
          happening, let us know.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all active:scale-95"
          >
            Try again
          </button>
          <Link
            href="/"
            className="px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333333] hover:border-[#c9a84c] text-white font-semibold rounded-full text-sm transition-all"
          >
            Go home
          </Link>
        </div>
        {error.digest && (
          <p className="mt-6 text-[10px] text-[#7a7270] font-mono">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
}
