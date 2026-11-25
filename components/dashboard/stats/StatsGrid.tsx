import StatsCard from "./StatsCard";
import { statsData, type StatItem } from "./stats-data";

interface StatsGridProps {
  items?: StatItem[];
}

export default function StatsGrid({ items = statsData }: StatsGridProps) {
  return (
    <section aria-labelledby="stats-heading" className="w-full">
      <div className="mb-5">
        <h2 id="stats-heading" className="text-lg font-semibold text-slate-900">
          Overview
        </h2>
        <p className="text-sm text-slate-500">
          Rooms, bookings and revenue at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {items.map(({ id, ...item }) => (
          <StatsCard key={id} {...item} />
        ))}
      </div>
    </section>
  );
}
