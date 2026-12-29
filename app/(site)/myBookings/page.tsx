import Heading from "@/components/Heading";

import { Suspense } from "react";
import BookingsList from "@/components/bookings/BookingsList";

const MyBookings = () => {
  return (
    <div className="mt-16 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* header */}
        <Heading
          heading="My Bookings"
          text="Here are your hotel bookings. You can view details and manage your reservations."
        />
        <Suspense fallback={<p>Loading bookings...</p>}>
          <BookingsList />
        </Suspense>
      </div>
    </div>
  );
};
export default MyBookings;
