
"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>

      <p className="text-muted-foreground">
        Failed to load your cart. Please try again.
      </p>

      <button
        onClick={() => reset()}
        className="rounded-md bg-primary px-5 py-2 text-primary-foreground"
      >
        Try Again
      </button>
    </div>
  );
}
