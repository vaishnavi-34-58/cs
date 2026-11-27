export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8"
    >
      <div className="space-y-4">
        <div className="h-3 w-28 rounded bg-soft" />
        <div className="h-10 w-2/3 max-w-lg rounded bg-soft" />
        <div className="h-5 w-1/2 max-w-md rounded bg-soft" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-44 rounded-md border border-line bg-soft/60"
          />
        ))}
      </div>
    </div>
  );
}

