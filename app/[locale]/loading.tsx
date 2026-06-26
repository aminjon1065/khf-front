/** Состояние загрузки раздела (Suspense / навигация). */
export default function Loading() {
  return (
    <div className="container py-16">
      <div className="mx-auto max-w-md animate-pulse space-y-4">
        <div className="h-7 w-2/3 rounded-lg bg-line" />
        <div className="h-4 w-full rounded bg-line" />
        <div className="h-4 w-5/6 rounded bg-line" />
        <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 rounded-xl bg-line" />
          ))}
        </div>
      </div>
    </div>
  );
}
