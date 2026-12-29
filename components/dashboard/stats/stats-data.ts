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

export type StatKey =
  | "totalRooms"
  | "availableRooms"
  | "totalBookings"
  | "pendingBookings"
  | "totalRevenue"
  | "checkInsLast365Days"
  | "checkOutsLast365Days"
  | "total-customers"
  | "new-customers"
  | "returning-customers"
  | "active-guests";

export interface StatItem {
  id: StatKey;
  title: string;
  description: string;
  value: number;
  format: StatFormat;
  icon: LucideIcon;
  tone: StatTone;
  /** Make the card span two columns on tablet/desktop (used to balance the grid). */
  wide?: boolean;
}

export const statsData: Omit<StatItem, "value">[] = [
  {
    id: "totalRooms",
    title: "Total Rooms",
    description: "All rooms in the property",
    format: "number",
    icon: BedDouble,
    tone: "blue",
  },
  {
    id: "availableRooms",
    title: "Available Rooms",
    description: "Open for booking today",
    format: "number",
    icon: DoorOpen,
    tone: "emerald",
  },
  {
    id: "totalBookings",
    title: "Total Bookings",
    description: "All bookings to date",
    format: "number",
    icon: CalendarCheck,
    tone: "indigo",
  },
  {
    id: "pendingBookings",
    title: "Pending Bookings",
    description: "Waiting for confirmation",
    format: "number",
    icon: Clock,
    tone: "amber",
  },
  {
    id: "totalRevenue",
    title: "Total Revenue",
    description: "Successful payments only",
    format: "currency",
    icon: Wallet,
    tone: "sky",
    wide: true,
  },
  {
    id: "checkInsLast365Days",
    title: "Check-ins Last 365 Days",
    description: "Guests who arrived",
    format: "number",
    icon: LogIn,
    tone: "cyan",
  },
  {
    id: "checkOutsLast365Days",
    title: "Check-outs Last 365 Days",
    description: "Guests who departed",
    format: "number",
    icon: LogOut,
    tone: "slate",
  },
];
