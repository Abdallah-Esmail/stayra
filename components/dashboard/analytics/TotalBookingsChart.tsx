"use client";
import Cookies from "js-cookie";

import { useEffect, useState, useSyncExternalStore } from "react";
import axios from "axios";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TimeRange = "week" | "month" | "year";

export interface BookingPoint {
  label: string;
  count: number;
}

export interface BookingsData {
  totalBookings: number;
  period: TimeRange;
  chartData: BookingPoint[];
}

const RANGE_CONFIG = {
  week: { label: "Week", axis: "Day of week", barSize: 32 },
  month: { label: "Month", axis: "Day of month", barSize: 14 },
  year: { label: "Year", axis: "Month", barSize: 28 },
} as const;

const RANGES = Object.keys(RANGE_CONFIG) as TimeRange[];
const AXIS_TEXT = "fill-slate-400 text-xs";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const bookingsWord = (n: number) => (n === 1 ? "booking" : "bookings");

function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia(REDUCED_MOTION);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: BookingPoint }>;
  range: TimeRange;
}

function ChartTooltip({ active, payload, range }: ChartTooltipProps) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;

  return (
    <div className="whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs shadow-lg">
      <p className="text-slate-300">
        {range === "month" ? `Day ${point.label}` : point.label}
      </p>
      <p className="font-semibold tabular-nums text-white">
        {point.count.toLocaleString()} {bookingsWord(point.count)}
      </p>
    </div>
  );
}

interface TotalBookingsChartProps {
  role: string;
  title?: string;
  defaultRange?: TimeRange;
  className?: string;
}

export default function TotalBookingsChart({
  role,
  title = "Total Bookings",
  defaultRange = "week",
  className = "",
}: TotalBookingsChartProps) {
  const token = Cookies.get("token");

  const [range, setRange] = useState<TimeRange>(defaultRange);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const [result, setResult] = useState<{
    range: TimeRange;
    data?: BookingsData;
  } | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get<{ status: string; data: BookingsData }>(
        `${process.env.NEXT_PUBLIC_API_URL}/${role === "admin" ? "admin" : "owner"}-dashboard/bookings-chart`,
        {
          params: { period: range },
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        },
      )
      .then((res) => setResult({ range, data: res.data.data }))
      .catch((error) => {
        if (!axios.isCancel(error)) setResult({ range });
      });

    return () => controller.abort();
  }, [range, retry]);

  const current = result?.range === range ? result : null;
  const totalBookings = current?.data?.totalBookings ?? 0;
  const chartData = current?.data?.chartData ?? [];
  const { axis, barSize } = RANGE_CONFIG[range];
  const hoveredCount = hovered === null ? undefined : chartData[hovered]?.count;

  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-6 ${className}`}
    >
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">
            <span className="font-medium tabular-nums text-slate-900">
              {current?.data ? totalBookings.toLocaleString() : "—"}
            </span>{" "}
            {bookingsWord(totalBookings)} this {range}
          </p>
        </div>

        <div
          role="group"
          aria-label="Select time range"
          className="inline-flex rounded-lg bg-slate-100 p-1"
        >
          {RANGES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={range === value}
              onClick={() => {
                setRange(value);
                setHovered(null);
              }}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 aria-pressed:bg-white aria-pressed:text-blue-600 aria-pressed:shadow-sm"
            >
              {RANGE_CONFIG[value].label}
            </button>
          ))}
        </div>
      </header>

      <div className="h-60 w-full text-blue-600 sm:h-72 [&_.recharts-cartesian-axis-line]:stroke-slate-200 [&_.recharts-cartesian-grid_line]:stroke-slate-100 [&_.recharts-reference-line-line]:stroke-blue-300">
        {!current ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">
            Loading...
          </p>
        ) : !current.data ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-slate-500">
            <p>Unable to load bookings</p>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setRetry((n) => n + 1);
              }}
              className="font-medium text-blue-600 underline"
            >
              Try again
            </button>
          </div>
        ) : totalBookings === 0 ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">
            No bookings this {range}
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              key={range}
              data={chartData}
              margin={{ top: 8, right: 8, bottom: 10, left: 8 }}
              barCategoryGap="20%"
              onMouseMove={(state: {
                activeTooltipIndex?: number | string | null;
              }) => {
                const index = state.activeTooltipIndex;
                setHovered(index == null ? null : Number(index));
              }}
              onMouseLeave={() => setHovered(null)}
            >
              <CartesianGrid vertical={false} />

              <XAxis
                dataKey="label"
                height={44}
                tickLine={false}
                tickMargin={8}
                interval={range === "month" ? "preserveStartEnd" : 0}
                minTickGap={range === "month" ? 16 : 0}
                tick={{ className: AXIS_TEXT }}
                label={{
                  value: axis,
                  position: "insideBottom",
                  offset: -16,
                  className: AXIS_TEXT,
                }}
              />

              <YAxis
                width={48}
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{ className: AXIS_TEXT }}
                label={{
                  value: "Bookings",
                  angle: -90,
                  position: "insideLeft",
                  offset: 4,
                  className: `${AXIS_TEXT} [text-anchor:middle]`,
                }}
              />

              <Tooltip
                cursor={false}
                content={(props) => (
                  <ChartTooltip
                    {...(props as unknown as ChartTooltipProps)}
                    range={range}
                  />
                )}
              />

              {hoveredCount !== undefined && (
                <ReferenceLine y={hoveredCount} strokeDasharray="4 4" />
              )}

              <Bar
                dataKey="count"
                fill="currentColor"
                maxBarSize={barSize}
                radius={[3, 3, 0, 0]}
                isAnimationActive={!reduceMotion}
                animationDuration={600}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
