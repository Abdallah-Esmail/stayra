import { Suspense } from "react";
import Heading from "@/components/Heading";
import RoomsContent from "@/components/rooms/RoomsContent";

type Props = {
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
};

function Rooms({ searchParams }: Props) {
  return (
    <main className="py-16">
      <div className="container mx-auto px-8">
        <Heading heading="Rooms" />
        <Suspense fallback={<p>Loading rooms...</p>}>
          <RoomsContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

export default Rooms;
