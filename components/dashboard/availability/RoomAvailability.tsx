"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { formatDate, formatNumber } from "@/components/dashboard/format";
import type { RoomAvailabilityData } from "./availability-data";

interface RoomAvailabilityProps {
  data: RoomAvailabilityData;
  className?: string;
}

// Same donut geometry as before: ring of width 12 on a 100-unit circle (r = 42),
// expressed as percentages of the chart radius for Recharts.
const INNER_RADIUS = "72%";
const OUTER_RADIUS = "96%";
const TRACK_COLOR = "#f1f5f9"; // slate-100

export default function RoomAvailability({
  data,
  className = "",
}: RoomAvailabilityProps) {
  const { totalRooms, available, occupied, reserved, updatedAt } = data;

  const segments = [
    {
      key: "available",
      label: "Available",
      hint: "Ready to book today",
      value: available,
      color: "#10b981",
      dot: "bg-emerald-500",
    }, // emerald-500
    {
      key: "occupied",
      label: "Occupied",
      hint: "Guests in-house",
      value: occupied,
      color: "#2563eb",
      dot: "bg-blue-600",
    }, // blue-600
    {
      key: "reserved",
      label: "Reserved",
      hint: "Booked, not yet arrived",
      value: reserved,
      color: "#f59e0b",
      dot: "bg-amber-500",
    }, // amber-500
  ];

  const percent = (value: number) =>
    totalRooms > 0 ? Math.round((value / totalRooms) * 100) : 0;

  return (
    <DashboardCard
      title="Room Availability"
      description={`Today · ${formatDate(updatedAt)}`}
      className={className}
    >
      <div className="flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-10 xl:flex-col xl:gap-6">
        <div
          className="relative h-44 w-44 shrink-0"
          role="img"
          aria-label={`${formatNumber(totalRooms)} rooms: ${available} available, ${occupied} occupied, ${reserved} reserved`}
        >
          <div className="absolute inset-0" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                {/* Track ring (also what shows when there are no rooms) */}
                <Pie
                  data={[{ value: 1 }]}
                  dataKey="value"
                  innerRadius={INNER_RADIUS}
                  outerRadius={OUTER_RADIUS}
                  startAngle={90}
                  endAngle={-270}
                  fill={TRACK_COLOR}
                  stroke="none"
                  isAnimationActive={false}
                />
                {/* Segments, clockwise from the top */}
                <Pie
                  data={segments}
                  dataKey="value"
                  nameKey="label"
                  innerRadius={INNER_RADIUS}
                  outerRadius={OUTER_RADIUS}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={0}
                  stroke="none"
                  isAnimationActive
                  animationDuration={600}
                  animationEasing="ease-out"
                >
                  {segments.map((segment) => (
                    <Cell key={segment.key} fill={segment.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
              {formatNumber(totalRooms)}
            </span>
            <span className="text-xs text-slate-500">Total rooms</span>
          </div>
        </div>

        <ul className="w-full max-w-sm space-y-3 md:max-w-xs xl:max-w-none">
          {segments.map((segment) => (
            <li key={segment.key} className="flex items-center gap-3">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${segment.dot}`}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900">
                  {segment.label}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {segment.hint}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums text-slate-900">
                  {formatNumber(segment.value)}
                </p>
                <p className="text-xs tabular-nums text-slate-500">
                  {percent(segment.value)}%
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="text-slate-500">Occupancy rate</span>
        <span className="font-semibold tabular-nums text-slate-900">
          {percent(occupied)}%
        </span>
      </div>
    </DashboardCard>
  );
}
