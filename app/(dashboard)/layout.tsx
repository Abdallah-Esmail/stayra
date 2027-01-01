// app/dashboard/layout.tsx
import { Suspense } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { getRole } from "../../components/role";
export type Role = "customer" | "hotel_owner" | "admin";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<p className="p-6">Loading...</p>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}

async function DashboardShell({ children }: { children: React.ReactNode }) {
  const role = await getRole();
  return (
    <>
      <TopBar role={role} />
      <div className="flex">
        <Sidebar role={role} />
        <main className="flex-1">{children}</main>
      </div>
    </>
  );
}
