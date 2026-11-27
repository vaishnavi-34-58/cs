"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-soft font-sans text-navy antialiased">
        <div className="mx-auto flex min-h-screen max-w-xl items-center px-5">
          <div className="w-full rounded-md border border-line bg-white p-8">
            <h1 className="text-2xl font-bold text-navy">
              Application error
            </h1>
            <p className="mt-3 text-sm text-navy2">
              The application encountered an unexpected error. Please reload or
              try again.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white"
            >
              Reload view
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}

