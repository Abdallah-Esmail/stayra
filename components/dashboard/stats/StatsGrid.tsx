import StatsCard from "./StatsCard";
import { statsData, type StatItem, type StatKey } from "./stats-data";
import { cookies } from "next/headers";

export default async function StatsGrid({ role }: { role: string }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/${role == "admin" ? "admin" : "owner"}-dashboard/stats`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    },
  );

  if (!res.ok) {
    throw new Error(`Failed to load stats (${res.status})`);
  }

  const result: { data: Record<StatKey, number | string | null> } =
    await res.json();

  const statsWithValues: StatItem[] = statsData.map((stat) => ({
    ...stat,
    value: Number(result.data[stat.id] ?? 0),
  }));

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
        {statsWithValues.map((item) => (
          <StatsCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
