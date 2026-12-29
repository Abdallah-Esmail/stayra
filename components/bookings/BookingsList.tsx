import Image from "next/image";
import CancelBookingButton from "@/components/bookings/CancelBookingButton";
import { BookingWithRoom } from "@/types/bookings.type";
import { handleApiError } from "@/utils/handleApiError";
import { cookies } from "next/headers";

import {
  Calendar,
  Users,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

const BookingsList = async () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };
  const getStatusTextColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "text-green-500";
      case "pending":
        return "text-yellow-500";
      case "cancelled":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return CheckCircle;
      case "pending":
        return Clock;
      case "cancelled":
        return XCircle;
      default:
        return Clock;
    }
  };
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });
  const data = await res.json();

  if (!res.ok) {
    handleApiError(data);
  }
  const bookings: BookingWithRoom[] = data.data;
  console.log(bookings);
  return (
    <>
      {/* Bookings List */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Desktop Header */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-6 px-6 py-4 border-b border-gray-200 font-semibold text-gray-700">
          <div className="col-span-4">Hotel & Room</div>
          <div className="col-span-3">Dates</div>
          <div className="col-span-2">Payment</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1">Actions</div>
        </div>

        <div className="divide-y divide-gray-100">
          {bookings.map((booking) => {
            const StatusIcon = getStatusIcon(booking.status);
            return (
              <div
                key={booking.id}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:items-center">
                  {/* Hotel & Room Info */}
                  <div className="col-span-1 md:col-span-4">
                    <div className="flex gap-4">
                      <Image
                        width={64}
                        height={80}
                        src={booking.room.mainImage}
                        alt={booking.room.type}
                        className="w-20 h-16 md:w-24 md:h-20 rounded-lg object-cover shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-lg mb-1">
                          {booking.room.roomNumber}
                        </h3>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <Users className="w-3 h-3" />
                          <span>
                            {booking.guestsCount} Guest
                            {booking.guestsCount > 1 ? "s" : ""}
                          </span>
                        </div>
                        <p className="text-blue-600 font-medium mb-1">
                          {booking.room.type}
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Dates */}
                  <div className="col-span-1 md:col-span-3">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-500">Check-in</p>
                          <p className="font-medium text-gray-800">
                            {new Date(booking.checkIn).toLocaleDateString(
                              "en-US",
                              {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-500">Check-out</p>
                          <p className="font-medium text-gray-800">
                            {new Date(booking.checkOut).toLocaleDateString(
                              "en-US",
                              {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payments */}
                  <div className="col-span-1 md:col-span-2">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Stripe</span>
                      </div>
                    </div>

                    <p className="font-bold text-lg text-gray-800">
                      ${booking.totalPrice}
                    </p>
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        booking.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {booking.isPaid ? "Paid" : "Unpaid"}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${getStatusColor(
                          booking.status,
                        )}`}
                      ></div>

                      <StatusIcon
                        className={`w-4 h-4 ${getStatusTextColor(
                          booking.status,
                        )}`}
                      />
                      <span
                        className={`font-medium capitalize ${getStatusTextColor(
                          booking.status,
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 md:col-span-1">
                    <div className="flex gap-2">
                      {booking.status !== "cancelled" && (
                        <CancelBookingButton bookingId={booking.id} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BookingsList;
