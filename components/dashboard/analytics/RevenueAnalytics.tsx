"use client";

import { useMemo, useState } from "react";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { formatCompact, formatCurrency } from "@/components/dashboard/format";
import RevenueAreaChart from "./RevenueAreaChart";
import RangeSelector from "./RangeSelector";
import {
  RANGE_OPTIONS,
  buildRevenueSeries,
  type AnalyticsRange,
  type PaymentRecord,
} from "./analytics-data";

interface RevenueAnalyticsProps {
  payments: PaymentRecord[];
  /** ISO timestamp used as "now" (passed from the server to keep SSR/CSR identical). */
  now: string;
  defaultRange?: AnalyticsRange;
  className?: string;
}

export default function RevenueAnalytics({
  payments,
  now,
  defaultRange = "12m",
  className = "",
}: RevenueAnalyticsProps) {
  const [range, setRange] = useState<AnalyticsRange>(defaultRange);

  const series = useMemo(
    () => buildRevenueSeries(payments, range, new Date(now)),
    [payments, range, now],
  );

  const rangeLabel = RANGE_OPTIONS.find((o) => o.value === range)?.description;

  return (
    <DashboardCard
      title="Revenue Analytics"
      description="Successful payments minus refunds"
      className={className}
      action={
        <RangeSelector
          value={range}
          onChange={setRange}
          label="Revenue analytics time range"
        />
      }
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <p className="text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
            {formatCurrency(series.net)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Net revenue · {rangeLabel}
          </p>
        </div>

        <dl className="flex gap-8 text-right">
          <div>
            <dt className="text-xs text-slate-500">Gross payments</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums text-slate-900">
              {formatCurrency(series.gross)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Refunds</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums text-red-600">
              −{formatCurrency(series.refunds)}
            </dd>
          </div>
        </dl>
      </div>

      <RevenueAreaChart
        points={series.points}
        formatTick={(v) => `$${formatCompact(v)}`}
        formatValue={formatCurrency}
      />
    </DashboardCard>
  );
}
