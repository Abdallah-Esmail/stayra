import type { ReactNode } from "react";

interface DashboardCardProps {
  title: string;
  description?: string;
  /** Rendered on the right side of the header (selectors, links…). */
  action?: ReactNode;
  /** Remove body padding, e.g. for edge-to-edge tables. */
  flush?: boolean;
  className?: string;
  children: ReactNode;
}

export default function DashboardCard({
  title,
  description,
  action,
  flush = false,
  className = "",
  children,
}: DashboardCardProps) {
  return (
    <section
      aria-label={title}
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <header className="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:pt-6">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          {description && (
            <p className="mt-0.5 text-sm text-slate-500">{description}</p>
          )}
        </div>
        {action}
      </header>
      <div className={flush ? "mt-5" : "px-5 pb-5 pt-5 sm:px-6 sm:pb-6"}>
        {children}
      </div>
    </section>
  );
}
