const numberFormatter = new Intl.NumberFormat("en-US");
const compactFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});
// Fixed time zone: server and client render the same output (no hydration mismatch).
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Africa/Cairo", // same as DASHBOARD_TIMEZONE
});

export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatCompact = (value: number) => compactFormatter.format(value);

// Single place to change the site currency.
const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** e.g. 4825650 → "$4,825,650" */
export const formatCurrency = (value: number) =>
  currencyFormatter.format(Math.round(value));

export const formatDate = (iso: string) => {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date);
};
