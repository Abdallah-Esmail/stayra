import { Suspense } from "react";
import CustomersStats from "@/components/dashboard/customers/CustomersStats";
import CustomersStatsSkeleton from "@/components/dashboard/customers/CustomersStatsSkeleton";
import CustomersTableSection from "@/components/dashboard/customers/CustomersTableSection";
import CustomersTableSkeleton from "@/components/dashboard/customers/CustomersTableSkeleton";

const CustomersPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            All Customers
          </h2>
          <p className="text-sm text-slate-500">
            Guests are registered automatically when they make a booking.
          </p>
        </div>

        {/* Stats */}
        <Suspense fallback={<CustomersStatsSkeleton />}>
          <CustomersStats />
        </Suspense>

        {/* Search, filters & table */}
        <div className="mt-8">
          <Suspense fallback={<CustomersTableSkeleton />}>
            <CustomersTableSection />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default CustomersPage;
