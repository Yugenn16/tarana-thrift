export default function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-900/5" aria-hidden="true">
      <div className="aspect-[4/5] bg-stone-200" />
      <div className="space-y-2.5 p-4">
        <div className="h-4 w-3/4 rounded bg-stone-200" />
        <div className="h-4 w-1/4 rounded bg-stone-200" />
        <div className="h-8 w-full rounded-lg bg-stone-200" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}