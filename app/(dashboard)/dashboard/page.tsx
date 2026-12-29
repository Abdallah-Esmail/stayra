// app/(dashboard)/dashboard/page.tsx
import { Suspense } from "react";

import { getRole } from "../libs/auth";
import { getMockBookings } from "@/components/dashboard/analytics/Booking";
import RevenueAnalytics from "@/components/dashboard/analytics/RevenueAnalytics";
import TotalBookingsChart from "@/components/dashboard/analytics/TotalBookingsChart";
import { getMockAnalyticsData } from "@/components/dashboard/analytics/analytics-mock";
import RoomAvailability from "@/components/dashboard/availability/RoomAvailability";
import { getMockRoomAvailability } from "@/components/dashboard/availability/availability-data";
import RecentBookings from "@/components/dashboard/recent-bookings/RecentBookings";
import { getMockRecentBookings } from "@/components/dashboard/recent-bookings/recent-bookings-data";
import StatsGrid from "@/components/dashboard/stats/StatsGrid";

async function DashboardContent() {
  // getRole reads cookies, so this already renders at request time
  const { role } = await getRole();

  // Replace these mock calls with API/database fetches of the same shape.
  const now = new Date();
  const { payments } = getMockAnalyticsData(now);
  const bookingsChartData = getMockBookings(now);
  const recentBookings = getMockRecentBookings(now);
  const availability = getMockRoomAvailability(now);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <StatsGrid role={role} />

      <div className="grid grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-3">
        <TotalBookingsChart
          // role={role}
          data={bookingsChartData}
          className="xl:col-span-2"
        />
        <RoomAvailability
          //  role={role}
          data={availability}
        />
      </div>

      <RevenueAnalytics
        // role={role}
        payments={payments}
        now={now.toISOString()}
      />

      <RecentBookings
        // role={role}
        bookings={recentBookings}
        limit={8}
      />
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
