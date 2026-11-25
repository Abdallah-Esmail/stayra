import type { LucideIcon } from "lucide-react";
import { formatCurrency, formatNumber } from "@/components/dashboard/format";
import type { StatFormat, StatTone } from "./stats-data";

export interface StatsCardProps {
  title: string;
  description?: string;
  value: number;
  format?: StatFormat;
  icon: LucideIcon;
  tone?: StatTone;
  wide?: boolean;
}

const toneStyles: Record<StatTone, { container: string; icon: string }> = {
  blue: { container: "bg-blue-50 ring-blue-100", icon: "text-blue-600" },
  sky: { container: "bg-sky-50 ring-sky-100", icon: "text-sky-600" },
  indigo: {
    container: "bg-indigo-50 ring-indigo-100",
    icon: "text-indigo-600",
  },
  amber: { container: "bg-amber-50 ring-amber-100", icon: "text-amber-600" },
  emerald: {
    container: "bg-emerald-50 ring-emerald-100",
    icon: "text-emerald-600",
  },
  cyan: { container: "bg-cyan-50 ring-cyan-100", icon: "text-cyan-600" },
  slate: { container: "bg-slate-100 ring-slate-200", icon: "text-slate-600" },
};

export default function StatsCard({
  title,
  description,
  value,
  format = "number",
  icon: Icon,
  tone = "blue",
  wide = false,
}: StatsCardProps) {
  const styles = toneStyles[tone];
  const formatted =
    format === "currency" ? formatCurrency(value) : formatNumber(value);

  return (
    <article
      className={[
        "group relative flex min-h-[148px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5",
        "shadow-sm transition-all duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        wide ? "sm:col-span-2" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-sm font-medium text-slate-600">{title}</h3>
        <span
          className={[
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset",
            "transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none",
            styles.container,
          ].join(" ")}
          aria-hidden="true"
        >
          <Icon className={`h-5 w-5 ${styles.icon}`} strokeWidth={2} />
        </span>
      </div>

      <div className="mt-4">
        <p className="flex items-baseline gap-1.5 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {formatted}
        </p>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>
    </article>
  );
}
