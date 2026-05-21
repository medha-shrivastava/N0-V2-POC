"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="space-y-4 p-8">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <button className="rounded border px-3 py-1 text-sm" onClick={() => reset()}>
        Retry
      </button>
    </div>
  );
}
