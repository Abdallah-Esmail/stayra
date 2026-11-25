import { ArrowRight } from "lucide-react";
import Link from "next/link";
import BookingStatusBadge from "@/components/dashboard/BookingStatusBadge";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { formatCurrency, formatDate } from "@/components/dashboard/format";
import type { RecentBooking } from "./recent-bookings-data";

interface RecentBookingsProps {
  bookings: RecentBooking[];
  /** How many of the latest bookings to show (5–10). */
  limit?: number;
  className?: string;
}

const thClass =
  "px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

export default function RecentBookings({
  bookings,
  limit = 8,
  className = "",
}: RecentBookingsProps) {
  const latest = [...bookings]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, Math.min(Math.max(limit, 5), 10));

  return (
    <DashboardCard
      title="Recent Bookings"
      description="Latest reservations across all rooms"
      flush
      className={`overflow-hidden ${className}`}
      action={
        <Link
          href="/dashboard/bookings"
          className="inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          View all
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      {latest.length === 0 ? (
        <p className="border-t border-slate-200 px-6 py-12 text-center text-sm text-slate-500">
          No bookings yet.
        </p>
      ) : (
        <div className="overflow-x-auto border-t border-slate-200">
          <table className="w-full min-w-[880px] text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70">
              <tr>
                <th className={thClass}>Booking ID</th>
                <th className={thClass}>Customer</th>
                <th className={thClass}>Room</th>
                <th className={thClass}>Check-in</th>
                <th className={thClass}>Check-out</th>
                <th className={thClass}>Amount</th>
                <th className={thClass}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {latest.map((booking) => (
                <tr
                  key={booking.id}
                  className="transition-colors hover:bg-blue-50/40"
                >
                  <td className="px-6 py-4 font-medium whitespace-nowrap text-slate-900">
                    {booking.id}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-100"
                        aria-hidden="true"
                      >
                        {getInitials(booking.customer.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900">
                          {booking.customer.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {booking.customer.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="font-medium text-slate-900">
                      {booking.room.type}
                    </p>
                    <p className="text-xs text-slate-500">
                      Room {booking.room.number}
                    </p>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    {formatDate(booking.checkInDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {formatDate(booking.checkOutDate)}
                  </td>

                  <td className="px-6 py-4 font-medium tabular-nums whitespace-nowrap text-slate-900">
                    {formatCurrency(booking.amount)}
                  </td>

                  <td className="px-6 py-4">
                    <BookingStatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardCard>
  );
}
