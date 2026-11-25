import { CheckCircle, Clock, XCircle, type LucideIcon } from "lucide-react";

export type BookingStatus = "confirmed" | "pending" | "cancelled";

const config: Record<BookingStatus, { icon: LucideIcon; badge: string }> = {
  confirmed: {
    icon: CheckCircle,
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  },
  pending: {
    icon: Clock,
    badge: "bg-amber-50 text-amber-700 ring-amber-100",
  },
  cancelled: {
    icon: XCircle,
    badge: "bg-red-50 text-red-700 ring-red-100",
  },
};

export default function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const { icon: Icon, badge } = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-inset ${badge}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  );
}
