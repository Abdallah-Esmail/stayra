import { UserCheck, UserPlus, UserRoundCheck, Users } from "lucide-react";
import type { StatItem } from "@/components/dashboard/stats/stats-data";
import type { CustomersStatsData } from "./customers-stats-data";

/** Maps API data to the same `StatItem` shape the Overview stats cards use. */
export function buildCustomersStatItems(data: CustomersStatsData): StatItem[] {
  return [
    {
      id: "total-customers",
      title: "Total Customers",
      description: "Registered customers",
      value: data.totalCustomers,
      format: "number",
      icon: Users,
      tone: "blue",
    },
    {
      id: "new-customers",
      title: "New Customers",
      description: "Registered this month",
      value: data.newThisMonth,
      format: "number",
      icon: UserPlus,
      tone: "sky",
    },
    {
      id: "returning-customers",
      title: "Returning Customers",
      description: "More than one booking",
      value: data.returningCustomers,
      format: "number",
      icon: UserCheck,
      tone: "indigo",
    },
    {
      id: "active-guests",
      title: "Active Guests",
      description: "Currently staying today",
      value: data.activeGuests,
      format: "number",
      icon: UserRoundCheck,
      tone: "emerald",
    },
  ];
}
