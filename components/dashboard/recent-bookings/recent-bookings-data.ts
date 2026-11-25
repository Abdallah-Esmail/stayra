import type { BookingStatus } from "@/components/dashboard/BookingStatusBadge";

export interface RecentBooking {
  id: string;
  /** ISO timestamp — used to pick the latest bookings. */
  createdAt: string;
  customer: { name: string; email: string };
  room: { type: string; number: string };
  /** ISO dates. */
  checkInDate: string;
  checkOutDate: string;
  /** Total amount in EGP. */
  amount: number;
  status: BookingStatus;
}

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;

const seed: {
  id: string;
  name: string;
  email: string;
  roomType: string;
  roomNumber: string;
  hoursAgo: number;
  checkInInDays: number;
  nights: number;
  rate: number;
  status: BookingStatus;
}[] = [
  { id: "BK-12048", name: "Ahmed Hassan", email: "ahmed.hassan@example.com", roomType: "Deluxe Suite", roomNumber: "204", hoursAgo: 1, checkInInDays: 2, nights: 3, rate: 3200, status: "pending" },
  { id: "BK-12047", name: "Mona Khalil", email: "mona.khalil@example.com", roomType: "Double Suite", roomNumber: "118", hoursAgo: 3, checkInInDays: 5, nights: 2, rate: 2400, status: "confirmed" },
  { id: "BK-12046", name: "Omar Farouk", email: "omar.farouk@example.com", roomType: "Exclusive Suite", roomNumber: "501", hoursAgo: 6, checkInInDays: 1, nights: 4, rate: 5400, status: "confirmed" },
  { id: "BK-12045", name: "Sara Mahmoud", email: "sara.mahmoud@example.com", roomType: "Deluxe Suite", roomNumber: "210", hoursAgo: 9, checkInInDays: 8, nights: 5, rate: 3200, status: "pending" },
  { id: "BK-12044", name: "Youssef Nabil", email: "youssef.nabil@example.com", roomType: "Double Suite", roomNumber: "122", hoursAgo: 14, checkInInDays: 3, nights: 1, rate: 2400, status: "cancelled" },
  { id: "BK-12043", name: "Laila Samir", email: "laila.samir@example.com", roomType: "Exclusive Suite", roomNumber: "503", hoursAgo: 20, checkInInDays: 12, nights: 3, rate: 5400, status: "confirmed" },
  { id: "BK-12042", name: "Karim Adel", email: "karim.adel@example.com", roomType: "Deluxe Suite", roomNumber: "207", hoursAgo: 27, checkInInDays: 0, nights: 2, rate: 3200, status: "confirmed" },
  { id: "BK-12041", name: "Nour El-Din", email: "nour.eldin@example.com", roomType: "Double Suite", roomNumber: "115", hoursAgo: 35, checkInInDays: 6, nights: 4, rate: 2400, status: "pending" },
  { id: "BK-12040", name: "Hana Ibrahim", email: "hana.ibrahim@example.com", roomType: "Deluxe Suite", roomNumber: "212", hoursAgo: 48, checkInInDays: 4, nights: 2, rate: 3200, status: "confirmed" },
  { id: "BK-12039", name: "Tarek Mostafa", email: "tarek.mostafa@example.com", roomType: "Exclusive Suite", roomNumber: "505", hoursAgo: 60, checkInInDays: 9, nights: 6, rate: 5400, status: "cancelled" },
];

/** Mock recent bookings. Swap for an API response of the same shape. */
export function getMockRecentBookings(now: Date): RecentBooking[] {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

  return seed.map((s) => ({
    id: s.id,
    createdAt: new Date(now.getTime() - s.hoursAgo * HOUR_MS).toISOString(),
    customer: { name: s.name, email: s.email },
    room: { type: s.roomType, number: s.roomNumber },
    checkInDate: new Date(today + s.checkInInDays * DAY_MS).toISOString(),
    checkOutDate: new Date(today + (s.checkInInDays + s.nights) * DAY_MS).toISOString(),
    amount: s.nights * s.rate,
    status: s.status,
  }));
}
