"use client";

import { useCancelBookingMutation } from "@/redux/features/bookings/bookingsApi";
import { Trash2 } from "lucide-react";

const CancelBookingButton = ({ bookingId }: { bookingId: string }) => {
  const [cancelBooking, { isLoading: isCancelling }] =
    useCancelBookingMutation();

  const handleCancel = async () => {
    if (isCancelling) return;
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;

    try {
      await cancelBooking(bookingId).unwrap();
      // toast.success("Booking  cancelled");
    } catch (err) {
      console.error("Cancel failed", err);
      // toast.error("Could not cancel the booking");
    }
  };

  return (
    <button
      onClick={handleCancel}
      className="rounded-lg p-2 text-red-600 transition-colors hover:bg-red-50"
      title="Cancel Booking"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
};

export default CancelBookingButton;
