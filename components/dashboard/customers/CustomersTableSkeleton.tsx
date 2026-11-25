export default function CustomersTableSkeleton() {
  return (
    <div
      aria-busy="true"
      className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex gap-3 border-b border-slate-200 p-4 sm:p-5">
        <div className="h-10 flex-1 rounded-xl bg-slate-100" />
        <div className="hidden h-10 w-36 rounded-xl bg-slate-100 sm:block" />
        <div className="hidden h-10 w-40 rounded-xl bg-slate-100 sm:block" />
      </div>
      <div className="divide-y divide-slate-100">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-3 px-6 py-4">
            <div className="h-9 w-9 rounded-full bg-slate-100" />
            <div className="h-4 w-40 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
