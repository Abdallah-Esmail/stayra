import { SearchX, Users } from "lucide-react";
import CustomerRow from "./CustomerRow";
import type { Customer } from "./customers-data";

const thClass =
  "px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap";

interface CustomersTableProps {
  customers: Customer[];
  /** True when there are no customers at all (vs. none matching the filters). */
  isEmptyList: boolean;
  onClearFilters: () => void;
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export default function CustomersTable({
  customers,
  isEmptyList,
  onClearFilters,
  onView,
  onEdit,
  onDelete,
}: CustomersTableProps) {
  if (customers.length === 0) {
    const Icon = isEmptyList ? Users : SearchX;
    return (
      <div className="flex flex-col items-center px-6 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-inset ring-blue-100">
          <Icon className="h-6 w-6 text-blue-600" aria-hidden="true" />
        </span>
        <h4 className="mt-4 text-base font-semibold text-slate-900">
          {isEmptyList ? "No customers yet" : "No customers found"}
        </h4>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          {isEmptyList
            ? "Guests will appear here after they make their first booking."
            : "Try a different search term or adjust your filters."}
        </p>
        {!isEmptyList && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1040px] text-sm">
        <thead className="border-b border-slate-200 bg-slate-50/70">
          <tr>
            <th className={thClass}>Customer</th>
            <th className={thClass}>Email</th>
            <th className={thClass}>Phone</th>
            <th className={thClass}>Total Bookings</th>
            <th className={thClass}>Total Spent</th>
            <th className={thClass}>Last Booking</th>
            <th className={thClass}>Status</th>
            <th className={`${thClass} text-right`}>Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-600">
          {customers.map((customer) => (
            <CustomerRow
              key={customer.id}
              customer={customer}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
