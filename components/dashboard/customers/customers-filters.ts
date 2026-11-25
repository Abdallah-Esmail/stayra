import type { Customer } from "./customers-data";

export type StatusFilter = "all" | "active" | "inactive";
export type DateFilter = "all" | "7d" | "30d" | "90d";
export type SortOption = "newest" | "oldest" | "most-bookings" | "highest-spending";

export interface CustomersFilters {
  query: string;
  status: StatusFilter;
  registered: DateFilter;
  sort: SortOption;
}

export const DEFAULT_FILTERS: CustomersFilters = {
  query: "",
  status: "all",
  registered: "all",
  sort: "newest",
};

export const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export const DATE_OPTIONS: { value: DateFilter; label: string }[] = [
  { value: "all", label: "All Time" },
  { value: "7d", label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
  { value: "90d", label: "Last 90 Days" },
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "most-bookings", label: "Most Bookings" },
  { value: "highest-spending", label: "Highest Spending" },
];

export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

const DAY_MS = 86_400_000;
const DATE_DAYS = { "7d": 7, "30d": 30, "90d": 90 } as const;
const PHONE_QUERY = /^[\d\s()+-]+$/;

export const hasActiveFilters = (f: CustomersFilters) =>
  f.query.trim() !== "" ||
  f.status !== DEFAULT_FILTERS.status ||
  f.registered !== DEFAULT_FILTERS.registered ||
  f.sort !== DEFAULT_FILTERS.sort;

const sorters: Record<SortOption, (a: Customer, b: Customer) => number> = {
  newest: (a, b) => Date.parse(b.registeredAt) - Date.parse(a.registeredAt),
  oldest: (a, b) => Date.parse(a.registeredAt) - Date.parse(b.registeredAt),
  "most-bookings": (a, b) => b.totalBookings - a.totalBookings,
  "highest-spending": (a, b) => b.totalSpent - a.totalSpent,
};

/**
 * Applies search + status + registration-date filters, then sorts.
 * `now` is passed in (not read here) so rendering stays pure.
 */
export function filterAndSortCustomers(
  customers: Customer[],
  filters: CustomersFilters,
  now: number,
): Customer[] {
  const query = filters.query.trim().toLowerCase();
  const queryDigits = PHONE_QUERY.test(query) ? query.replace(/\D/g, "") : "";
  const cutoff =
    filters.registered === "all" ? null : now - DATE_DAYS[filters.registered] * DAY_MS;

  return customers
    .filter((customer) => {
      if (filters.status !== "all" && customer.status !== filters.status) return false;
      if (cutoff !== null && Date.parse(customer.registeredAt) < cutoff) return false;

      if (query) {
        const matches =
          customer.name.toLowerCase().includes(query) ||
          customer.email.toLowerCase().includes(query) ||
          customer.phone.toLowerCase().includes(query) ||
          (queryDigits !== "" && customer.phone.replace(/\D/g, "").includes(queryDigits));
        if (!matches) return false;
      }
      return true;
    })
    .sort(sorters[filters.sort]);
}
