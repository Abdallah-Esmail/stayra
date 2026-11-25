"use client";

import { useMemo, useState } from "react";
import CustomersPagination from "./CustomersPagination";
import CustomersTable from "./CustomersTable";
import CustomersToolbar from "./CustomersToolbar";
import type { Customer } from "./customers-data";
import {
  DEFAULT_FILTERS,
  PAGE_SIZE_OPTIONS,
  filterAndSortCustomers,
  hasActiveFilters,
  type CustomersFilters,
} from "./customers-filters";

/** Client-side state for search, filters, sorting and pagination. */
export default function CustomersExplorer({ customers }: { customers: Customer[] }) {
  const [filters, setFilters] = useState<CustomersFilters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(PAGE_SIZE_OPTIONS[0]);
  // "Now" is captured when a registration-date filter is picked (inside an event
  // handler), so nothing time-dependent runs during render.
  const [anchor, setAnchor] = useState(0);

  const filtered = useMemo(
    () => filterAndSortCustomers(customers, filters, anchor),
    [customers, filters, anchor],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const updateFilters = (patch: Partial<CustomersFilters>) => {
    if (patch.registered && patch.registered !== "all") setAnchor(Date.now());
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  // TODO: wire these to your customer details / edit / delete flows.
  const handleView = (customer: Customer) => void customer;
  const handleEdit = (customer: Customer) => void customer;
  const handleDelete = (customer: Customer) => void customer;

  return (
    <section
      aria-label="Customers"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <CustomersToolbar
        filters={filters}
        hasActiveFilters={hasActiveFilters(filters)}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      <CustomersTable
        customers={pageItems}
        isEmptyList={customers.length === 0}
        onClearFilters={clearFilters}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {filtered.length > 0 && (
        <CustomersPagination
          page={currentPage}
          pageSize={pageSize}
          totalItems={filtered.length}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      )}
    </section>
  );
}
