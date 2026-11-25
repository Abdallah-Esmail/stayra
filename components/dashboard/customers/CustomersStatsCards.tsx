import StatsCard from "@/components/dashboard/stats/StatsCard";
import { buildCustomersStatItems } from "./customers-stats-config";
import type { CustomersStatsData } from "./customers-stats-data";

interface CustomersStatsCardsProps {
  data: CustomersStatsData;
  className?: string;
}

/** Presentational: 1 column on mobile, 2 on tablet, 4 on desktop (same breakpoints as the Overview stats). */
export default function CustomersStatsCards({
  data,
  className = "",
}: CustomersStatsCardsProps) {
  const items = buildCustomersStatItems(data);

  return (
    <section
      aria-label="Customers statistics"
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 ${className}`}
    >
      {items.map(({ id, ...item }) => (
        <StatsCard key={id} {...item} />
      ))}
    </section>
  );
}
