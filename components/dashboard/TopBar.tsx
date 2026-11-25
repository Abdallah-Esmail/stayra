import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const TopBar = () => {
  return (
    <header className="sticky top-0 z-30 flex h-[57px] items-center justify-between border-b border-slate-200 bg-white px-4 md:px-8">
      <Link
        href="/dashboard"
        className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <Image
          src="/logo.svg"
          alt="Stayra"
          width={150}
          height={47.43}
          priority
          className="h-10 w-auto"
        />
      </Link>

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-100"
            aria-hidden="true"
          >
            A
          </span>
          <p className="hidden text-sm font-medium text-slate-700 sm:block">
            Hi, Admin
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
