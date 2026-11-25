// Mock booking data. Replace `getMockBookings` with an API call later;
// the chart only depends on the `BookingsByRange` shape below.

export type TimeRange = "week" | "month" | "year";

export interface BookingPoint {
  /** Short X-axis label (e.g. "Mon", "12", "Jan") */
  label: string;
  /** Full label shown in the tooltip (e.g. "Monday, Nov 24") */
  tooltipLabel: string;
  bookings: number;
}

export type BookingsByRange = Record<TimeRange, BookingPoint[]>;

// Deterministic PRNG so the mock data is stable between renders.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Hotel seasonality: summer and December peaks, quieter winter/autumn.
const SEASON = [0.8, 0.8, 0.9, 1, 1.05, 1.2, 1.35, 1.35, 1.1, 1, 0.9, 1.15];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const daysIn = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

function dailyBookings(date: Date, rand: () => number) {
  const dow = date.getDay(); // 0 = Sun
  const weekendBoost = dow === 5 || dow === 6 ? 8 : dow === 0 ? 3 : 0;
  return Math.round((16 + weekendBoost) * SEASON[date.getMonth()] + rand() * 6);
}

export function getMockBookings(now: Date = new Date()): BookingsByRange {
  const rand = mulberry32(now.getFullYear() * 100 + now.getMonth());
  const year = now.getFullYear();
  const month = now.getMonth();

  // Week (Monday–Sunday)
  const mondayOffset = (now.getDay() + 6) % 7;
  const week: BookingPoint[] = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(year, month, now.getDate() - mondayOffset + i);
    return {
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      tooltipLabel: d.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      }),
      bookings: dailyBookings(d, rand),
    };
  });

  // Month (every day of the current month)
  const monthData: BookingPoint[] = Array.from(
    { length: daysIn(year, month) },
    (_, i) => {
      const d = new Date(year, month, i + 1);
      return {
        label: String(i + 1),
        tooltipLabel: d.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        bookings: dailyBookings(d, rand),
      };
    },
  );

  // Year (12 months)
  const yearData: BookingPoint[] = MONTHS.map((label, m) => ({
    label,
    tooltipLabel: `${label} ${year}`,
    bookings: Math.round(daysIn(year, m) * 20 * SEASON[m] + rand() * 40),
  }));

  return { week, month: monthData, year: yearData };
}
