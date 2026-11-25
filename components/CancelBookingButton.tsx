"use client";

import { Trash2 } from "lucide-react";

const CancelBookingButton = ({ bookingId }: { bookingId: string }) => {
  const handleCancel = () => {
    console.log("Cancel booking:", bookingId);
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
