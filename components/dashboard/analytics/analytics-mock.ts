import {
  startOfUtcDay,
  type BookingRecord,
  type PaymentRecord,
} from "./analytics-data";

const DAY_MS = 86_400_000;
const HISTORY_DAYS = 400;

// Deterministic PRNG so the mock data is stable between renders.
function createRandom(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Mock bookings + payments. Swap for API data of the same shape. */
export function getMockAnalyticsData(now: Date): {
  bookings: BookingRecord[];
  payments: PaymentRecord[];
} {
  const rand = createRandom(20260624);
  const today = startOfUtcDay(now);
  const bookings: BookingRecord[] = [];
  const payments: PaymentRecord[] = [];

  for (let d = HISTORY_DAYS - 1; d >= 0; d--) {
    const dayStart = today - d * DAY_MS;
    const date = new Date(dayStart);
    const weekday = date.getUTCDay();
    const growth = 1 + ((HISTORY_DAYS - d) / HISTORY_DAYS) * 0.35;
    const weekend = weekday === 5 || weekday === 6 ? 1.35 : 1;
    const season = 1 + 0.18 * Math.sin(((date.getUTCMonth() - 2) / 12) * Math.PI * 2);
    const count = Math.max(0, Math.round(4 * growth * weekend * season + (rand() - 0.5) * 4));

    for (let i = 0; i < count; i++) {
      const createdAt = dayStart + Math.floor(rand() * DAY_MS);
      if (createdAt > now.getTime()) continue;

      const bookingId = `BK-${10000 + bookings.length}`;
      bookings.push({ id: bookingId, createdAt: new Date(createdAt).toISOString() });

      const roll = rand();
      const status = roll < 0.86 ? "success" : roll < 0.94 ? "pending" : "failed";
      const amount = Math.round((700 + rand() * 3500) / 50) * 50;
      let refundedAmount: number | undefined;
      if (status === "success" && rand() < 0.06) {
        refundedAmount = rand() < 0.5 ? amount : Math.round(amount / 2 / 50) * 50;
      }

      payments.push({
        id: `PAY-${10000 + payments.length}`,
        bookingId,
        createdAt: new Date(Math.min(createdAt + 5 * 60_000, now.getTime())).toISOString(),
        amount,
        status,
        ...(refundedAmount ? { refundedAmount } : {}),
      });
    }
  }

  return { bookings, payments };
}
