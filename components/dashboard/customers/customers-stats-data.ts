/**
 * Customers statistics — data layer (mock for now).
 *
 * Definitions (computed by the backend):
 * - totalCustomers:     all registered customers (accounts are created through the booking flow).
 * - newThisMonth:       customers registered during the current calendar month.
 * - returningCustomers: customers with more than one booking (cancelled bookings excluded).
 * - activeGuests:       distinct customers whose stay covers today
 *                       (check-in ≤ today < check-out) on a non-cancelled booking.
 */
export interface CustomersStatsData {
  totalCustomers: number;
  newThisMonth: number;
  returningCustomers: number;
  activeGuests: number;
}

/**
 * Replace the body with a real API / database call returning `CustomersStatsData`.
 * The UI components don't need to change.
 */
export async function getCustomersStats(): Promise<CustomersStatsData> {
  return {
    totalCustomers: 1284,
    newThisMonth: 96,
    returningCustomers: 412,
    activeGuests: 58,
  };
}
