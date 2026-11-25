import Image from "next/image";
import { formatCurrency, formatDate, formatNumber } from "@/components/dashboard/format";
import CustomerActions from "./CustomerActions";
import type { Customer, CustomerStatus } from "./customers-data";

const statusStyles: Record<CustomerStatus, { label: string; badge: string; dot: string }> = {
  active: {
    label: "Active",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  inactive: {
    label: "Inactive",
    badge: "bg-slate-100 text-slate-600 ring-slate-200",
    dot: "bg-slate-400",
  },
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

interface CustomerRowProps {
  customer: Customer;
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export default function CustomerRow({ customer, onView, onEdit, onDelete }: CustomerRowProps) {
  const status = statusStyles[customer.status];

  return (
    <tr className="transition-colors hover:bg-blue-50/40">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          {customer.avatar ? (
            <Image
              src={customer.avatar}
              alt=""
              width={36}
              height={36}
              unoptimized
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
            />
          ) : (
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-100"
              aria-hidden="true"
            >
              {getInitials(customer.name)}
            </span>
          )}
          <span className="whitespace-nowrap font-medium text-slate-900">{customer.name}</span>
        </div>
      </td>
      <td className="px-6 py-4">{customer.email}</td>
      <td className="whitespace-nowrap px-6 py-4">{customer.phone}</td>
      <td className="px-6 py-4 font-medium tabular-nums text-slate-900">
        {formatNumber(customer.totalBookings)}
      </td>
      <td className="whitespace-nowrap px-6 py-4 font-medium tabular-nums text-slate-900">
        {formatCurrency(customer.totalSpent)}
      </td>
      <td className="whitespace-nowrap px-6 py-4">
        {customer.lastBookingAt ? formatDate(customer.lastBookingAt) : "—"}
      </td>
      <td className="px-6 py-4">
        <span
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${status.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
          {status.label}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <CustomerActions
          customerName={customer.name}
          onView={() => onView(customer)}
          onEdit={() => onEdit(customer)}
          onDelete={() => onDelete(customer)}
        />
      </td>
    </tr>
  );
}
