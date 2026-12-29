import BookingForm from "@/components/roomDetails/BookingForm";
import RoomGallery from "@/components/roomDetails/RoomGallery";
import { Room } from "@/types/room.type";
import { handleApiError } from "@/utils/handleApiError";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

type RoomPageProps = {
  params: Promise<{ id: string }>;
};

export default function SingleRoom({ params }: RoomPageProps) {
  return (
    <Suspense
      fallback={<div className="container mx-auto px-8 py-8">Loading...</div>}
    >
      <RoomContent params={params} />
    </Suspense>
  );
}

async function RoomContent({ params }: RoomPageProps) {
  const { id } = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms/${id}`);

  const data = await res.json();
  if (!res.ok) {
    handleApiError(data);
  }
  const room: Room = data.data;
  console.log(room);
  return (
    <main className="py-8 sm:py-10">
      <div className="container mx-auto px-4 sm:px-8">
        <Link
          href="/rooms"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to rooms
        </Link>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.7fr)]">
          <section>
            <RoomGallery mainImage={room.mainImage} images={room.imageUrls} />

            <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold text-heading sm:text-4xl">
                  {room.type}
                </h1>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  room.status == "available"
                    ? "bg-primary/10 text-primary"
                    : "bg-orange/10 text-orange"
                }`}
              >
                {room.status == "available" ? "Available" : "Unavailable"}
              </span>
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-heading/70 sm:text-base">
              {room.description}
            </p>

            <h2 className="mt-8 text-xl font-semibold text-heading">
              Amenities
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {room.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                >
                  {amenity}
                </li>
              ))}
            </ul>
          </section>

          <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-36">
            <p className="text-sm text-paragraph">Price per night</p>
            <p className="mt-1 flex items-baseline gap-1 text-3xl font-semibold text-primary">
              ${room.pricePerNight}
              <span className="text-base font-normal text-paragraph">
                / night
              </span>
            </p>
            <BookingForm
              id={room.id}
              pricePerNight={room.pricePerNight}
              status={room.status}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
