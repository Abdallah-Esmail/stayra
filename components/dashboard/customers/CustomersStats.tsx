import CustomersStatsCards from "./CustomersStatsCards";
import { getCustomersStats } from "./customers-stats-data";

/**
 * Async server component: fetches the data and renders the cards.
 * Place it right below the Customers header, wrapped in <Suspense>:
 *
 *   <Suspense fallback={<CustomersStatsSkeleton />}>
 *     <CustomersStats />
 *   </Suspense>
 */
export default async function CustomersStats({ className = "" }: { className?: string }) {
  const data = await getCustomersStats();
  return <CustomersStatsCards data={data} className={className} />;
}
