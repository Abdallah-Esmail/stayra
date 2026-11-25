import {
  BedDouble,
  CalendarCheck,
  Clock,
  DoorOpen,
  LogIn,
  LogOut,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type StatFormat = "number" | "currency";

export type StatTone =
  | "blue"
  | "sky"
  | "indigo"
  | "amber"
  | "emerald"
  | "cyan"
  | "slate";

export interface StatItem {
  id: string;
  title: string;
  description: string;
  value: number;
  format: StatFormat;
  icon: LucideIcon;
  tone: StatTone;
  /** Make the card span two columns on tablet/desktop (used to balance the grid). */
  wide?: boolean;
}

/**
 * Mock data. Replace `value` with figures from your API / database:
 * - Total Revenue: sum of payments where status === "SUCCESS" only.
 * - Check-ins / Check-outs: counted over the last 365 days.
 */
export const statsData: StatItem[] = [
  {
    id: "total-rooms",
    title: "Total Rooms",
    description: "All rooms in the property",
    value: 120,
    format: "number",
    icon: BedDouble,
    tone: "blue",
  },
  {
    id: "available-rooms",
    title: "Available Rooms",
    description: "Open for booking today",
    value: 34,
    format: "number",
    icon: DoorOpen,
    tone: "emerald",
  },
  {
    id: "total-bookings",
    title: "Total Bookings",
    description: "All bookings to date",
    value: 2486,
    format: "number",
    icon: CalendarCheck,
    tone: "indigo",
  },
  {
    id: "pending-bookings",
    title: "Pending Bookings",
    description: "Waiting for confirmation",
    value: 18,
    format: "number",
    icon: Clock,
    tone: "amber",
  },
  {
    id: "total-revenue",
    title: "Total Revenue",
    description: "Successful payments only",
    value: 412850,
    format: "currency",
    icon: Wallet,
    tone: "sky",
    wide: true,
  },
  {
    id: "checkins-365",
    title: "Check-ins Last 365 Days",
    description: "Guests who arrived",
    value: 1932,
    format: "number",
    icon: LogIn,
    tone: "cyan",
  },
  {
    id: "checkouts-365",
    title: "Check-outs Last 365 Days",
    description: "Guests who departed",
    value: 1874,
    format: "number",
    icon: LogOut,
    tone: "slate",
  },
];
