"use client";

import { useMemo } from "react";
import type { ReactElement } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SeriesPoint } from "./analytics-data";

/* Recharts version of the dashboard area chart (same look as ./charts AreaChart). */

const TICK_COUNT = 4;

// Same palette as the rest of the dashboard.
const LINE_COLOR = "#2563eb"; // blue-600
const FILL_COLOR = "#3b82f6"; // blue-500 (rendered at 10% opacity)
const CURSOR_COLOR = "#bfdbfe"; // blue-200
const GRID_COLOR = "#f1f5f9"; // slate-100
const AXIS_LINE_COLOR = "#e2e8f0"; // slate-200
const TICK_CLASS = "fill-slate-400 text-xs tabular-nums";

function niceStep(raw: number, integer: boolean): number {
  if (raw <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(raw));
  for (const m of [1, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    const step = m * pow;
    if (step >= raw && (!integer || Number.isInteger(step))) return step;
  }
  return 10 * pow;
}

interface ChartProps {
  points: SeriesPoint[];
  formatValue: (value: number) => string;
  formatTick: (value: number) => string;
  /** Force whole-number axis ticks (counts). */
  integerAxis?: boolean;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: SeriesPoint }>;
  formatValue: (value: number) => string;
}

function ChartTooltip({
  active,
  payload,
  formatValue,
}: ChartTooltipProps): ReactElement | null {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;

  return (
    <div className="whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs shadow-lg">
      <p className="text-slate-300">{point.tooltipLabel}</p>
      <p className="font-semibold tabular-nums text-white">
        {formatValue(point.value)}
      </p>
    </div>
  );
}

export default function RevenueAreaChart({
  points,
  formatValue,
  formatTick,
  integerAxis = false,
}: ChartProps) {
  const count = points.length;

  const { axisMax, yTicks } = useMemo(() => {
    const maxValue = Math.max(0, ...points.map((p) => p.value));
    const step = niceStep(maxValue / TICK_COUNT, integerAxis);
    return {
      axisMax: step * TICK_COUNT,
      yTicks: Array.from({ length: TICK_COUNT + 1 }, (_, i) => step * i),
    };
  }, [points, integerAxis]);

  // Same label thinning as the original chart: every 5th label when there are many points.
  const xTicks = useMemo(
    () =>
      count > 12
        ? points.filter((_, i) => (count - 1 - i) % 5 === 0).map((p) => p.key)
        : undefined,
    [points, count],
  );

  const labelByKey = useMemo(
    () => new Map(points.map((p) => [p.key, p.label])),
    [points],
  );

  return (
    <div className="h-[276px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={points}
          margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
        >
          <CartesianGrid vertical={false} stroke={GRID_COLOR} />

          <XAxis
            dataKey="key"
            height={28}
            tickLine={false}
            axisLine={{ stroke: AXIS_LINE_COLOR }}
            tickMargin={12}
            padding={{ left: 12, right: 12 }}
            ticks={xTicks}
            interval={xTicks ? 0 : "preserveStartEnd"}
            minTickGap={12}
            tickFormatter={(key: string) => labelByKey.get(key) ?? key}
            tick={{ className: TICK_CLASS }}
          />

          <YAxis
            width={60}
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            domain={[0, axisMax]}
            ticks={yTicks}
            tickFormatter={(v: number) => formatTick(v)}
            tick={{ className: TICK_CLASS }}
          />

          <Tooltip
            // Cast keeps this working across Recharts v2/v3 tooltip typings
            content={(props) => (
              <ChartTooltip
                {...(props as unknown as Omit<
                  ChartTooltipProps,
                  "formatValue"
                >)}
                formatValue={formatValue}
              />
            )}
            cursor={{ stroke: CURSOR_COLOR, strokeWidth: 1 }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke={LINE_COLOR}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={FILL_COLOR}
            fillOpacity={0.1}
            dot={false}
            activeDot={{
              r: 5,
              fill: LINE_COLOR,
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            isAnimationActive
            animationDuration={600}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
