
export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 h-9 w-48 animate-pulse rounded bg-gray-200" />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-lg bg-gray-200"
            />
          ))}
        </div>

        <div className="h-64 animate-pulse rounded-lg bg-gray-200" />
      </div>
    </main>
  );
}
