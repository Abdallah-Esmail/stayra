"use client";

import {
  CalendarArrowRight,
  DoorOpen,
  LayoutGrid,
  User,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarLink {
  name: string;
  path: string;
  icon: LucideIcon;
}

const adminSidebarLinks: SidebarLink[] = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutGrid },
  { name: "Rooms", path: "/dashboard/rooms", icon: DoorOpen },
  { name: "Bookings", path: "/dashboard/bookings", icon: CalendarArrowRight },
  { name: "Customers", path: "/dashboard/customers", icon: User },
];
const ownerSidebarLinks: SidebarLink[] = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutGrid },
  { name: "Rooms", path: "/dashboard/rooms", icon: DoorOpen },
  { name: "Bookings", path: "/dashboard/bookings", icon: CalendarArrowRight },
  { name: "Customers", path: "/dashboard/customers", icon: User },
];

const Sidebar = ({ role }: { role: string }) => {
  const pathname = usePathname();

  return (
    <aside className="sticky top-[57px] h-[calc(100vh-57px)] w-16 shrink-0 self-start overflow-y-auto border-r border-slate-200 bg-white transition-all duration-300 md:w-64">
      <nav
        aria-label="Dashboard navigation"
        className="flex flex-col gap-1 p-2 md:p-3"
      >
        {(role === "admin" ? adminSidebarLinks : ownerSidebarLinks).map(
          ({ name, path, icon: Icon }) => {
            // "/dashboard" must match exactly, otherwise it would stay active on every sub-page.
            const isActive =
              path === "/dashboard"
                ? pathname === path
                : pathname === path || pathname.startsWith(`${path}/`);

            return (
              <Link
                key={path}
                href={path}
                title={name}
                aria-current={isActive ? "page" : undefined}
                className={`group flex items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:justify-start ${
                  isActive
                    ? "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 transition-colors ${
                    isActive
                      ? "text-blue-600"
                      : "text-slate-400 group-hover:text-slate-600"
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden md:block">{name}</span>
              </Link>
            );
          },
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
