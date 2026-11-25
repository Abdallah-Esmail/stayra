/** Loading placeholder with the same grid + card size as CustomersStatsCards. */
export default function CustomersStatsSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-busy="true"
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 ${className}`}
    >
      {Array.from({ length: 4 }, (_, i) => (
        <div
          key={i}
          className="min-h-[148px] animate-pulse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-start justify-between">
            <div className="h-4 w-28 rounded bg-slate-100" />
            <div className="h-11 w-11 rounded-xl bg-slate-100" />
          </div>
          <div className="mt-6 h-8 w-20 rounded bg-slate-100" />
          <div className="mt-2 h-3 w-32 rounded bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
