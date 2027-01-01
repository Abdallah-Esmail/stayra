// app/(dashboard)/dashboard/page.tsx
import { Suspense } from "react";

import { getRole } from "../../../components/role";
import RevenueAnalytics from "@/components/dashboard/analytics/RevenueAnalytics";
import TotalBookingsChart from "@/components/dashboard/analytics/TotalBookingsChart";
import RoomAvailability from "@/components/dashboard/availability/RoomAvailability";
import RecentBookings from "@/components/dashboard/recent-bookings/RecentBookings";
import StatsGrid from "@/components/dashboard/stats/StatsGrid";
async function DashboardContent() {
  const role = await getRole();
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <StatsGrid role={role} />

      <div className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-3">
        <TotalBookingsChart role={role} className="xl:col-span-2" />
        <RoomAvailability role={role} />
      </div>

      <RevenueAnalytics role={role} />

      <RecentBookings role={role} />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl text-sm text-slate-500">
            Loading dashboard…
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
