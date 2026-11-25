/**
 * Types + aggregation helpers for the analytics charts.
 * Replace the mock source (analytics-mock.ts) with API responses that match
 * `BookingRecord[]` / `PaymentRecord[]` — nothing else needs to change.
 *
 * All bucketing is done in UTC so server and client agree.
 */

export type AnalyticsRange = "7d" | "30d" | "12m";

export const RANGE_OPTIONS: {
  value: AnalyticsRange;
  label: string;
  description: string;
}[] = [
  { value: "7d", label: "7 Days", description: "Last 7 days" },
  { value: "30d", label: "30 Days", description: "Last 30 days" },
  { value: "12m", label: "12 Months", description: "Last 12 months" },
];

export interface BookingRecord {
  id: string;
  /** ISO timestamp. Bookings are counted by this field. */
  createdAt: string;
}

export type PaymentStatus = "success" | "pending" | "failed";

export interface PaymentRecord {
  id: string;
  bookingId: string;
  /** ISO timestamp. */
  createdAt: string;
  amount: number;
  status: PaymentStatus;
  /** Amount refunded from this payment (EGP). */
  refundedAmount?: number;
}

export interface SeriesPoint {
  key: string;
  /** Short axis label. */
  label: string;
  /** Longer label shown in tooltips. */
  tooltipLabel: string;
  value: number;
}

export interface BookingSeries {
  points: SeriesPoint[];
  total: number;
}

export interface RevenueSeries {
  points: SeriesPoint[];
  gross: number;
  refunds: number;
  net: number;
}

const DAY_MS = 86_400_000;

const weekdayShort = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" });
const dayMonthShort = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", timeZone: "UTC" });
const dayFull = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthShort = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const monthFull = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

interface Bucket {
  key: string;
  start: number;
  end: number;
  label: string;
  tooltipLabel: string;
}

export const startOfUtcDay = (date: Date) =>
  Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());

function buildBuckets(range: AnalyticsRange, now: Date): Bucket[] {
  if (range === "12m") {
    const year = now.getUTCFullYear();
    const month = now.getUTCMonth();
    return Array.from({ length: 12 }, (_, i) => {
      const offset = 11 - i;
      const start = Date.UTC(year, month - offset, 1);
      const end = Date.UTC(year, month - offset + 1, 1);
      const d = new Date(start);
      return {
        key: d.toISOString().slice(0, 7),
        start,
        end,
        label: monthShort.format(d),
        tooltipLabel: monthFull.format(d),
      };
    });
  }

  const days = range === "7d" ? 7 : 30;
  const today = startOfUtcDay(now);
  return Array.from({ length: days }, (_, i) => {
    const start = today - (days - 1 - i) * DAY_MS;
    const d = new Date(start);
    return {
      key: d.toISOString().slice(0, 10),
      start,
      end: start + DAY_MS,
      label: days === 7 ? weekdayShort.format(d) : dayMonthShort.format(d),
      tooltipLabel: dayFull.format(d),
    };
  });
}

function aggregate<T>(
  items: T[],
  buckets: Bucket[],
  getTime: (item: T) => number,
  getValue: (item: T) => number,
): SeriesPoint[] {
  const totals = new Array<number>(buckets.length).fill(0);
  const first = buckets[0].start;
  const last = buckets[buckets.length - 1].end;

  for (const item of items) {
    const time = getTime(item);
    if (Number.isNaN(time) || time < first || time >= last) continue;
    const index = buckets.findIndex((b) => time >= b.start && time < b.end);
    if (index >= 0) totals[index] += getValue(item);
  }

  return buckets.map((b, i) => ({
    key: b.key,
    label: b.label,
    tooltipLabel: b.tooltipLabel,
    value: totals[i],
  }));
}

const sum = (points: SeriesPoint[]) => points.reduce((acc, p) => acc + p.value, 0);

/** Booking counts grouped by `createdAt`. */
export function buildBookingSeries(
  bookings: BookingRecord[],
  range: AnalyticsRange,
  now: Date,
): BookingSeries {
  const points = aggregate(bookings, buildBuckets(range, now), (b) => Date.parse(b.createdAt), () => 1);
  return { points, total: sum(points) };
}

/** Revenue = successful payments only, minus refunds. */
export function buildRevenueSeries(
  payments: PaymentRecord[],
  range: AnalyticsRange,
  now: Date,
): RevenueSeries {
  const buckets = buildBuckets(range, now);
  const successful = payments.filter((p) => p.status === "success");
  const time = (p: PaymentRecord) => Date.parse(p.createdAt);

  const grossPoints = aggregate(successful, buckets, time, (p) => p.amount);
  const refundPoints = aggregate(successful, buckets, time, (p) => p.refundedAmount ?? 0);

  const points = grossPoints.map((p, i) => ({ ...p, value: p.value - refundPoints[i].value }));
  const gross = sum(grossPoints);
  const refunds = sum(refundPoints);

  return { points, gross, refunds, net: gross - refunds };
}
