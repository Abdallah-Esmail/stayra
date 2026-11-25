import { BedDouble, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/components/dashboard/format";

const rooms = [
  {
    name: "Nile View Deluxe",
    category: "Nile view",
    offerPrice: 180,
    roomType: "Deluxe suite",
    rating: 4.8,
    isAvailable: true,
    image: "/img1.png",
  },
  {
    name: "Royal Executive",
    category: "City view",
    offerPrice: 320,
    roomType: "Exclusive suite",
    rating: 4.6,
    isAvailable: false,
    image: "/img2.png",
  },
  {
    name: "Garden Double",
    category: "Garden view",
    offerPrice: 130,
    roomType: "Double suite",
    rating: 4.7,
    isAvailable: true,
    image: "/img3.png",
  },
];

const thClass =
  "px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap";

const DashboardRooms = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Your Rooms
            </h2>
            <p className="mt-1 text-sm text-slate-500">Manage all rooms here</p>
          </div>
          <Link
            href="/dashboard/rooms/add-room"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Room
          </Link>
        </div>

        <h2 className="mb-4 text-lg font-semibold text-slate-900">All Rooms</h2>

        {/* Table card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70">
                <tr>
                  <th className={thClass}>Room</th>
                  <th className={thClass}>Category</th>
                  <th className={thClass}>Price/Night</th>
                  <th className={thClass}>Available</th>
                  <th className={thClass}>Rating</th>
                  <th className={thClass}>Room Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {rooms.map((room) => (
                  <tr
                    key={room.name}
                    className="transition-colors hover:bg-blue-50/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                          <Image
                            width={160}
                            height={112}
                            src={room.image}
                            alt={room.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="font-medium text-slate-900">
                          {room.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-100">
                        {room.category}
                      </span>
                    </td>

                    <td className="px-6 py-4 font-medium tabular-nums text-slate-900 whitespace-nowrap">
                      {formatCurrency(room.offerPrice)}
                    </td>

                    <td className="px-6 py-4">
                      <label className="relative inline-flex cursor-pointer items-center">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          defaultChecked={room.isAvailable}
                          aria-label={`Availability for ${room.name}`}
                        />
                        <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors duration-200 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2" />
                        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-5" />
                      </label>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 font-medium text-slate-900">
                        {room.rating}
                        <Star size={16} fill="#FACC15" color="#FACC15" />
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5 whitespace-nowrap">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 ring-1 ring-inset ring-blue-100">
                          <BedDouble
                            className="h-4 w-4 text-blue-600"
                            aria-hidden="true"
                          />
                        </span>
                        {room.roomType}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardRooms;
