"use client";

import { ChevronDown, FilterX, Search, X } from "lucide-react";
import {
  DATE_OPTIONS,
  SORT_OPTIONS,
  STATUS_OPTIONS,
  type CustomersFilters,
  type DateFilter,
  type SortOption,
  type StatusFilter,
} from "./customers-filters";

interface CustomersToolbarProps {
  filters: CustomersFilters;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<CustomersFilters>) => void;
  onClear: () => void;
}

interface FilterSelectProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

function FilterSelect<T extends string>({ label, value, options, onChange }: FilterSelectProps<T>) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-slate-500">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white pl-3 pr-9 text-sm text-slate-900 shadow-sm transition-colors hover:border-blue-200 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </span>
    </label>
  );
}

export default function CustomersToolbar({
  filters,
  hasActiveFilters,
  onChange,
  onClear,
}: CustomersToolbarProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:p-5 lg:flex-row lg:items-end">
      {/* Search */}
      <label className="block lg:min-w-64 lg:flex-1">
        <span className="mb-1 block text-xs font-medium text-slate-500">Search</span>
        <span className="relative block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Search by name, email or phone"
            autoComplete="off"
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ query: "" })}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </span>
      </label>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-auto lg:grid-cols-[9rem_10rem_11rem]">
        <FilterSelect<StatusFilter>
          label="Status"
          value={filters.status}
          options={STATUS_OPTIONS}
          onChange={(status) => onChange({ status })}
        />
        <FilterSelect<DateFilter>
          label="Registration Date"
          value={filters.registered}
          options={DATE_OPTIONS}
          onChange={(registered) => onChange({ registered })}
        />
        <FilterSelect<SortOption>
          label="Sort By"
          value={filters.sort}
          options={SORT_OPTIONS}
          onChange={(sort) => onChange({ sort })}
        />
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClear}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <FilterX className="h-4 w-4" aria-hidden="true" />
          Clear filters
        </button>
      )}
    </div>
  );
}
