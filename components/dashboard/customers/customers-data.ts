/**
 * Customers list — data layer (mock for now).
 * Customers are created by the booking flow, so there is no "create" API here.
 * Replace `getCustomers()` with an API / database call that returns `Customer[]`.
 */
export type CustomerStatus = "active" | "inactive";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** Optional avatar URL; initials are used as a fallback. */
  avatar?: string;
  /** Number of non-cancelled bookings. */
  totalBookings: number;
  /** Lifetime spend from successful payments, in USD. */
  totalSpent: number;
  /** ISO dates. `lastBookingAt` is null if the customer never completed a booking. */
  lastBookingAt: string | null;
  registeredAt: string;
  /** active = booked within the last 6 months or currently staying; inactive = otherwise. */
  status: CustomerStatus;
}

const DAY_MS = 86_400_000;
const INACTIVE_AFTER_DAYS = 180;

const people: { name: string; phone: string }[] = [
  { name: "Ahmed Hassan", phone: "+20 100 123 4567" },
  { name: "Mona Khalil", phone: "+20 111 987 6543" },
  { name: "Omar Farouk", phone: "+20 122 456 7890" },
  { name: "Laila Samir", phone: "+20 101 765 4321" },
  { name: "Karim Adel", phone: "+20 109 321 6540" },
  { name: "Nour El-Din", phone: "+20 106 112 2334" },
  { name: "Youssef Nabil", phone: "+20 114 556 7788" },
  { name: "Hana Ibrahim", phone: "+20 120 889 0011" },
  { name: "Tarek Mostafa", phone: "+20 102 443 2211" },
  { name: "Sara Mahmoud", phone: "+20 112 667 8899" },
  { name: "Mahmoud Saleh", phone: "+20 105 990 1122" },
  { name: "Dina Fathy", phone: "+20 127 334 5566" },
  { name: "Ali Reda", phone: "+20 100 778 9900" },
  { name: "Salma Gamal", phone: "+20 115 221 3344" },
  { name: "Hossam Wael", phone: "+20 109 665 4433" },
  { name: "Rania Zaki", phone: "+20 122 118 8776" },
  { name: "Mostafa Aly", phone: "+20 101 090 8070" },
  { name: "Yasmin Tawfik", phone: "+20 111 303 4040" },
  { name: "Emily Carter", phone: "+1 415 555 0142" },
  { name: "James Wilson", phone: "+1 212 555 0198" },
  { name: "Lukas Meyer", phone: "+49 151 2345 6789" },
  { name: "Sofia Rossi", phone: "+39 333 123 4567" },
  { name: "Daniel Brooks", phone: "+44 7700 900123" },
  { name: "Elena Petrova", phone: "+7 916 123 45 67" },
  { name: "Olivia Martin", phone: "+33 6 12 34 56 78" },
  { name: "Noah Johnson", phone: "+1 310 555 0177" },
  { name: "Isabella Garcia", phone: "+34 612 345 678" },
  { name: "Liam O'Connor", phone: "+353 85 123 4567" },
  { name: "Mia Schneider", phone: "+49 160 9876 5432" },
  { name: "Lucas Silva", phone: "+55 11 91234 5678" },
  { name: "Anna Kowalski", phone: "+48 512 345 678" },
  { name: "Hiroshi Tanaka", phone: "+81 90 1234 5678" },
  { name: "Chloe Dubois", phone: "+33 7 65 43 21 09" },
  { name: "Ethan Clark", phone: "+44 7911 123456" },
  { name: "Fatima Al-Sayed", phone: "+971 50 123 4567" },
  { name: "Marco Bianchi", phone: "+39 347 765 4321" },
];

// Deterministic pseudo-random so the mock data is stable between renders.
function createRandom(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getMockCustomers(now: Date): Customer[] {
  const rand = createRandom(7_2026);
  const nowMs = now.getTime();

  return people.map((person, i) => {
    // Spread registrations from "today" back ~2 years so every date filter has results.
    const registeredDaysAgo = i < 6 ? i * 1.2 : 8 + Math.floor(rand() * 720);
    const totalBookings = 1 + Math.floor(rand() * 8);
    const lastBookingDaysAgo = Math.floor(rand() * registeredDaysAgo * (i % 5 === 0 ? 1 : 0.6));
    const registeredAt = new Date(nowMs - registeredDaysAgo * DAY_MS).toISOString();
    const lastBookingAt = new Date(nowMs - lastBookingDaysAgo * DAY_MS).toISOString();

    return {
      id: `CU-${1000 + i}`,
      name: person.name,
      email: `${person.name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "")}@example.com`,
      phone: person.phone,
      totalBookings,
      totalSpent: totalBookings * (Math.round((120 + rand() * 220) / 5) * 5),
      lastBookingAt,
      registeredAt,
      status: lastBookingDaysAgo > INACTIVE_AFTER_DAYS ? "inactive" : "active",
    };
  });
}

/**
 * NOTE: the mock is relative to "today", so call `connection()` (next/server)
 * before this when `cacheComponents` is enabled. A real API call won't need it.
 */
export async function getCustomers(): Promise<Customer[]> {
  return getMockCustomers(new Date());
}
