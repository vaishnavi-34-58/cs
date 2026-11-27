"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 sm:px-8">
      <div className="rounded-md border border-line bg-white p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-magenta">
          Temporary Display Interruption
        </p>
        <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          Something went wrong loading this page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-navy2">
          An unexpected display error occurred. Your previously submitted form
          information was not affected. You can retry loading this view or
          return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy2"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center rounded-md border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-soft"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

