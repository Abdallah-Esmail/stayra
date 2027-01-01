import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import RoomAvailabilityChart from "./RoomAvailabilityChart";

export interface RoomAvailability {
  date: string;
  totalRooms: number;
  available: number;
  occupied: number;
  reserved: number;
  /** ISO timestamp of the snapshot. */
  updatedAt: string;
}

interface RoomAvailabilityProps {
  role: string;
  className?: string;
}

interface ApiResponse {
  status: string;
  data: RoomAvailability;
}

export default async function RoomAvailability({
  role,
  className = "",
}: RoomAvailabilityProps) {
  const token = (await cookies()).get("token")?.value;
  if (!token) redirect("/login");

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/${role === "admin" ? "admin" : "owner"}-dashboard/room-availability`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    },
  );

  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error("Failed to fetch room availability");

  const { data }: ApiResponse = await res.json();

  return <RoomAvailabilityChart data={data} className={className} />;
}
