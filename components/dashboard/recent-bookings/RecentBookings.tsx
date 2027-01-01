import { ArrowRight } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import BookingStatusBadge from "@/components/dashboard/BookingStatusBadge";
import DashboardCard from "@/components/dashboard/DashboardCard";
import { formatCurrency, formatDate } from "@/components/dashboard/format";

export interface Booking {
  id: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
  };
  room: {
    id: string;
    roomNumber: string;
    type: "single" | "double" | "suite" | "deluxe";
  };
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled";
}

interface RecentBookingsProps {
  role: string;
  className?: string;
}

const thClass =
  "px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap";

const cellLinkClass = "flex h-[68px] flex-col items-start justify-center px-6";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

export default async function RecentBookings({
  role,
  className = "",
}: RecentBookingsProps) {
  const token = (await cookies()).get("token")?.value;
  if (!token) redirect("/login");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/bookings${role === "admin" ? "" : "/hotel"}?sort=-createdAt&limit=8`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    },
  );

  if (res.status === 401) redirect("/login");
  if (!res.ok) return null;

  const { data } = await res.json();
  const bookings = data;
  const latest = bookings ?? [];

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
          {bookings ? "No bookings yet." : "Unable to load bookings."}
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
              {latest.map((booking: Booking) => {
                const name = booking.user
                  ? `${booking.user.firstName} ${booking.user.lastName}`
                  : "—";

                return (
                  <tr
                    key={booking.id}
                    className="transition-colors hover:bg-blue-50/40"
                  >
                    <td
                      title={booking.id}
                      className="p-0 font-medium whitespace-nowrap text-slate-900"
                    >
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        #{booking.id.slice(0, 8)}
                      </Link>
                    </td>
                    <td className="p-0 font-medium whitespace-nowrap text-slate-900">
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-100"
                            aria-hidden="true"
                          >
                            {getInitials(name)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-900">
                              {name}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                              {booking.user?.email}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </td>
                    <td className="p-0 whitespace-nowrap">
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        <p className="font-medium capitalize text-slate-900">
                          {booking.room.type}
                        </p>
                        <p className="text-xs text-slate-500">
                          Room {booking.room.roomNumber}
                        </p>
                      </Link>
                    </td>
                    <td className="p-0 whitespace-nowrap">
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        {formatDate(booking.checkIn)}
                      </Link>
                    </td>
                    <td className="p-0 whitespace-nowrap">
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        {formatDate(booking.checkOut)}
                      </Link>
                    </td>
                    <td className="p-0 font-medium tabular-nums whitespace-nowrap text-slate-900">
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        {formatCurrency(Number(booking.totalPrice))}
                      </Link>
                    </td>
                    <td className="p-0">
                      <Link
                        href={`/bookings/${booking.id}`}
                        className={cellLinkClass}
                      >
                        <BookingStatusBadge status={booking.status} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </DashboardCard>
  );
}
