import CancelBookingButton from "@/components/bookings/CancelBookingButton";
import { bookingData } from "@/public/assets";
import {
  Calendar,
  Users,
  Moon,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { formatCurrency } from "@/components/dashboard/format";

type BookingStatus = "confirmed" | "pending" | "cancelled";

const statusConfig: Record<BookingStatus, { icon: LucideIcon; badge: string }> =
  {
    confirmed: {
      icon: CheckCircle,
      badge: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    },
    pending: {
      icon: Clock,
      badge: "bg-amber-50 text-amber-700 ring-amber-100",
    },
    cancelled: {
      icon: XCircle,
      badge: "bg-red-50 text-red-700 ring-red-100",
    },
  };

const fallbackStatus = {
  icon: Clock,
  badge: "bg-slate-100 text-slate-600 ring-slate-200",
};

const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

const getNights = (checkIn: string | Date, checkOut: string | Date) =>
  Math.max(
    1,
    Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86_400_000,
    ),
  );

const DashboardBookings = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">All Bookings</h2>
          <p className="text-sm text-slate-500">
            Review and manage all guest reservations.
          </p>
        </div>

        {/* Bookings card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Desktop header */}
          <div className="hidden border-b border-slate-200 bg-slate-50/70 px-6 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid md:grid-cols-12 md:gap-6">
            <div className="col-span-4">Room</div>
            <div className="col-span-3">Dates</div>
            <div className="col-span-2">Payment</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1">Actions</div>
          </div>

          <div className="divide-y divide-slate-100">
            {bookingData.map((booking) => {
              const status =
                statusConfig[booking.status as BookingStatus] ?? fallbackStatus;
              const StatusIcon = status.icon;
              const nights = getNights(
                booking.checkInDate,
                booking.checkOutDate,
              );

              return (
                <div
                  key={booking._id}
                  className="p-5 transition-colors hover:bg-blue-50/40 sm:p-6"
                >
                  <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:items-center md:gap-6">
                    {/* Room (single hotel → no hotel name / address) */}
                    <div className="md:col-span-4">
                      <div className="flex items-center gap-4">
                        <Image
                          width={192}
                          height={160}
                          src={booking.room.images[0]}
                          alt={booking.room.roomType}
                          className="h-16 w-20 shrink-0 rounded-lg border border-slate-200 object-cover md:h-20 md:w-24"
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-base font-semibold text-slate-900">
                            {booking.room.roomType}
                          </h3>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <Users className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              {booking.guests} Guest
                              {booking.guests > 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                            <Moon className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              {nights} Night{nights > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="md:col-span-3">
                      <div className="space-y-3">
                        {[
                          { label: "Check-in", date: booking.checkInDate },
                          { label: "Check-out", date: booking.checkOutDate },
                        ].map(({ label, date }) => (
                          <div key={label} className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 ring-1 ring-inset ring-blue-100">
                              <Calendar
                                className="h-4 w-4 text-blue-600"
                                aria-hidden="true"
                              />
                            </span>
                            <div>
                              <p className="text-xs text-slate-500">{label}</p>
                              <p className="text-sm font-medium text-slate-900">
                                {formatDate(date)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Payment */}
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <CreditCard className="h-4 w-4 text-slate-400" />
                        <span>{booking.paymentMethod}</span>
                      </div>
                      <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">
                        {formatCurrency(booking.totalPrice)}
                      </p>
                      <span
                        className={`mt-1 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                          booking.isPaid
                            ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
                            : "bg-red-50 text-red-700 ring-red-100"
                        }`}
                      >
                        {booking.isPaid ? "Paid" : "Unpaid"}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="md:col-span-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-inset ${status.badge}`}
                      >
                        <StatusIcon
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {booking.status}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="md:col-span-1">
                      <div className="flex gap-2">
                        {booking.status !== "cancelled" && (
                          <CancelBookingButton bookingId={booking._id} />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardBookings;
