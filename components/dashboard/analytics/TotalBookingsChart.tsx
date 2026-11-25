"use client";

import { useMemo, useRef, useState } from "react";
import type { MouseEvent, ReactElement } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  BookingPoint,
  BookingsByRange,
  TimeRange,
} from "@/components/dashboard/analytics/Booking";

const RANGES: ReadonlyArray<{ value: TimeRange; label: string }> = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

const X_AXIS_LABEL: Record<TimeRange, string> = {
  week: "Day of week",
  month: "Day of month",
  year: "Month",
};

const RANGE_SUBTITLE: Record<TimeRange, string> = {
  week: "this week",
  month: "this month",
  year: "this year",
};

// Same palette as the dashboard's other charts (slate neutrals + blue-600).
const GRID_COLOR = "#f1f5f9"; // slate-100
const AXIS_LINE_COLOR = "#e2e8f0"; // slate-200
const CURSOR_LINE_COLOR = "#93c5fd"; // blue-300
// Max width of each bar. Bars shrink automatically on narrow screens.
const MAX_BAR_SIZE: Record<TimeRange, number> = {
  week: 32,
  month: 14,
  year: 28,
};

// Chart insets (px): margin + axis sizes. Used to keep the guide line inside the plot area.
const X_AXIS_HEIGHT = 44;
const Y_AXIS_WIDTH = 48;
const CHART_MARGIN = { top: 8, right: 8, bottom: 10, left: 8 };
const PLOT = {
  top: CHART_MARGIN.top,
  right: CHART_MARGIN.right,
  bottom: CHART_MARGIN.bottom + X_AXIS_HEIGHT,
  left: CHART_MARGIN.left + Y_AXIS_WIDTH,
};

const TICK_COUNT = 4;

function niceStep(raw: number): number {
  if (raw <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    const step = m * pow;
    if (step >= raw && Number.isInteger(step)) return step;
  }
  return 10 * pow;
}

const AXIS_TEXT_CLASS = "fill-slate-400 text-xs";

interface TotalBookingsChartProps {
  data: BookingsByRange;
  title?: string;
  defaultRange?: TimeRange;
  className?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: BookingPoint }>;
}

function ChartTooltip({
  active,
  payload,
}: ChartTooltipProps): ReactElement | null {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;

  return (
    <div className="whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs shadow-lg">
      <p className="text-slate-300">{point.tooltipLabel}</p>
      <p className="font-semibold tabular-nums text-white">
        {point.bookings.toLocaleString()}{" "}
        {point.bookings === 1 ? "booking" : "bookings"}
      </p>
    </div>
  );
}

export default function TotalBookingsChart({
  data,
  title = "Total Bookings",
  defaultRange = "week",
  className = "",
}: TotalBookingsChartProps) {
  const [range, setRange] = useState<TimeRange>(defaultRange);
  const guideRef = useRef<HTMLDivElement>(null);

  const points: BookingPoint[] = data[range] ?? [];

  // Fixed Y scale so the guide line's position can be mapped from a value.
  const { axisMax, yTicks } = useMemo(() => {
    const max = Math.max(1, ...points.map((p) => p.bookings));
    const step = niceStep(max / TICK_COUNT);
    return {
      axisMax: step * TICK_COUNT,
      yTicks: Array.from({ length: TICK_COUNT + 1 }, (_, i) => step * i),
    };
  }, [points]);

  // Horizontal guide line at the hovered day's value; slides between days via CSS transition.
  // Updated through a ref, so mouse moves don't re-render the chart.
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const guide = guideRef.current;
    if (!guide || points.length === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const plotWidth = rect.width - PLOT.left - PLOT.right;
    const plotHeight = rect.height - PLOT.top - PLOT.bottom;

    const inside =
      x >= PLOT.left &&
      x <= PLOT.left + plotWidth &&
      y >= 0 &&
      y <= PLOT.top + plotHeight;

    if (!inside) {
      guide.style.display = "none";
      return;
    }

    const index = Math.min(
      points.length - 1,
      Math.floor(((x - PLOT.left) / plotWidth) * points.length),
    );
    const value = points[index].bookings;
    const top = PLOT.top + plotHeight * (1 - value / axisMax);

    if (guide.style.display === "none") {
      // Appear in place instead of sliding in from the last position.
      guide.style.transition = "none";
      guide.style.top = `${top}px`;
      guide.style.display = "block";
      void guide.offsetHeight; // flush styles
      guide.style.transition = "";
    } else {
      guide.style.top = `${top}px`;
    }
  };

  const hideGuide = () => {
    if (guideRef.current) guideRef.current.style.display = "none";
  };

  const total = useMemo(
    () => points.reduce((sum, p) => sum + p.bookings, 0),
    [points],
  );

  const xInterval: number | "preserveStartEnd" =
    range === "month" ? "preserveStartEnd" : 0;

  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-6 ${className}`}
    >
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">
            <span className="font-medium tabular-nums text-slate-900">
              {total.toLocaleString()}
            </span>{" "}
            bookings {RANGE_SUBTITLE[range]}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select time range"
          className="inline-flex rounded-lg bg-slate-100 p-1"
        >
          {RANGES.map(({ value, label }) => {
            const active = range === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRange(value)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* text-blue-600 + currentColor keeps the bars on the dashboard's primary blue */}
      <div
        className="relative h-60 w-full text-blue-600 sm:h-72"
        onMouseMove={handleMouseMove}
        onMouseLeave={hideGuide}
      >
        <div
          ref={guideRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-10 border-t border-dashed border-blue-300 transition-[top] duration-200 ease-out"
          style={{ display: "none", left: PLOT.left, right: PLOT.right }}
        />
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            key={range} // remount so the animation replays on filter change
            data={points}
            margin={CHART_MARGIN}
            barCategoryGap="20%"
          >
            <CartesianGrid vertical={false} stroke={GRID_COLOR} />

            <XAxis
              dataKey="label"
              height={X_AXIS_HEIGHT}
              tickLine={false}
              axisLine={{ stroke: AXIS_LINE_COLOR }}
              tickMargin={8}
              interval={xInterval}
              minTickGap={range === "month" ? 16 : 0}
              tick={{ className: AXIS_TEXT_CLASS }}
              label={{
                value: X_AXIS_LABEL[range],
                position: "insideBottom",
                offset: -16,
                className: AXIS_TEXT_CLASS,
              }}
            />

            <YAxis
              allowDecimals={false}
              domain={[0, axisMax]}
              ticks={yTicks}
              tickLine={false}
              axisLine={false}
              width={Y_AXIS_WIDTH}
              tick={{ className: AXIS_TEXT_CLASS }}
              label={{
                value: "Bookings",
                angle: -90,
                position: "insideLeft",
                offset: 4,
                style: { textAnchor: "middle" },
                className: AXIS_TEXT_CLASS,
              }}
            />

            <Tooltip
              // Cast keeps this working across Recharts v2/v3 tooltip typings
              content={(props) => (
                <ChartTooltip {...(props as unknown as ChartTooltipProps)} />
              )}
              cursor={false}
            />

            <Bar
              dataKey="bookings"
              fill="currentColor"
              maxBarSize={MAX_BAR_SIZE[range]}
              radius={[3, 3, 0, 0]}
              isAnimationActive
              animationDuration={600}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
