import RoomCard from "./RoomCard";
import { GetRoomsResponse, Room } from "@/types/room.type";

type SearchParams = {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
};

interface Props {
  searchParams?: Promise<SearchParams>;
}

async function getAvailableRooms(
  checkIn: string,
  checkOut: string,
  guests: number,
): Promise<GetRoomsResponse> {
  const query = new URLSearchParams({
    checkIn,
    checkOut,
    guests: String(guests),
  });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/rooms/check-available-rooms?${query}`,
    { cache: "no-store" },
  );
  if (!res.ok) throw new Error("Failed to fetch available rooms");
  return res.json();
}

async function getAllRooms(): Promise<GetRoomsResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch rooms");
  return res.json();
}

const RoomsContent = async ({ searchParams }: Props) => {
  const params = await searchParams;

  const res =
    params?.checkIn && params?.checkOut && Number(params?.guests) > 0
      ? await getAvailableRooms(
          params.checkIn,
          params.checkOut,
          Number(params.guests),
        )
      : await getAllRooms();

  const rooms = res.data;

  if (rooms.length === 0) {
    return <p>No rooms available for the selected dates.</p>;
  }

  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {rooms.map((room: Room) => (
        <RoomCard room={room} key={room.id} />
      ))}
    </div>
  );
};

export default RoomsContent;
