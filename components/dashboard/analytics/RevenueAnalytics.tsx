"use client";

import { useEffect, useId, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { formatCompact, formatCurrency } from "@/components/dashboard/format";
import RangeSelector from "./RangeSelector";
import { RANGE_OPTIONS, type AnalyticsRange } from "./analytics-data";

type RevenuePeriod = "7days" | "30days" | "12months";

const toPeriod = (range: string): RevenuePeriod =>
  range.startsWith("12")
    ? "12months"
    : range.startsWith("30")
      ? "30days"
      : "7days";

interface RevenuePoint {
  label: string;
  date: string;
  grossPayments: number;
  refunds: number;
  netRevenue: number;
}

interface RevenueData {
  period: RevenuePeriod;
  grossPayments: number;
  refunds: number;
  netRevenue: number;
  chartData: RevenuePoint[];
}

function RevenueTooltip({ active, payload }: TooltipContentProps) {
  const point = payload?.[0]?.payload as RevenuePoint | undefined;
  if (!active || !point) return null;

  return (
    <div className="rounded-lg bg-slate-900 px-3 py-2 text-xs shadow-lg">
      <p className="text-slate-300">{point.label}</p>
      <p className="font-semibold tabular-nums text-white">
        {formatCurrency(point.netRevenue)}
      </p>
    </div>
  );
}

export default function RevenueAnalytics({
  role,
  className = "",
}: {
  role: string;
  className?: string;
}) {
  const [range, setRange] = useState<AnalyticsRange>("12m");
  const period = toPeriod(range);
  const [result, setResult] = useState<{
    period: RevenuePeriod;
    data: RevenueData | null;
  } | null>(null);
  const gradientId = useId();

  const token = Cookies.get("token");
  useEffect(() => {
    let ignore = false;

    async function fetchRevenue() {
      try {
        const res = await axios.get<{ status: string; data: RevenueData }>(
          `${process.env.NEXT_PUBLIC_API_URL}/${role === "admin" ? "admin" : "owner"}-dashboard/revenue-chart`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            params: { period },
          },
        );

        if (!ignore) {
          setResult({ period, data: res.data.data });
        }
      } catch {
        if (!ignore) {
          setResult({ period, data: null });
        }
      }
    }

    fetchRevenue();

    return () => {
      ignore = true;
    };
  }, [period, role, token]);

  const current = result?.period === period ? result : null;
  const data = current?.data;
  const money = (value?: number) =>
    value === undefined ? "—" : formatCurrency(value);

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
            {money(data?.netRevenue)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Net revenue ·{" "}
            {RANGE_OPTIONS.find((o) => o.value === range)?.description}
          </p>
        </div>

        <dl className="flex gap-8 text-right">
          <div>
            <dt className="text-xs text-slate-500">Gross payments</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums text-slate-900">
              {money(data?.grossPayments)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Refunds</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums text-red-600">
              {data?.refunds ? "−" : ""}
              {money(data?.refunds)}
            </dd>
          </div>
        </dl>
      </div>

      {!data ? (
        <p className="flex h-64 items-center justify-center text-sm text-slate-500">
          {current ? "Unable to load revenue" : "Loading..."}
        </p>
      ) : (
        <AreaChart
          responsive
          className="h-64 w-full text-blue-600 [&_.recharts-cartesian-grid_line]:stroke-slate-100"
          data={data.chartData}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity={0.25} />
              <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            minTickGap={16}
            tick={{ className: "fill-slate-400 text-xs" }}
          />
          <YAxis
            width="auto"
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `$${formatCompact(v)}`}
            tick={{ className: "fill-slate-400 text-xs" }}
          />
          <Tooltip content={RevenueTooltip} />
          <Area
            type="monotone"
            dataKey="netRevenue"
            stroke="currentColor"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
          />
        </AreaChart>
      )}
    </DashboardCard>
  );
}
