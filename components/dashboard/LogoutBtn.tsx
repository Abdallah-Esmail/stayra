"use client";
import { LogOut } from "lucide-react";
import { setAuth } from "@/redux/features/auth/authSlice";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";
import { redirect } from "next/navigation";

function LogoutBtn() {
  const dispatch = useDispatch();
  const handleLogout = () => {
    Cookies.remove("token");
    dispatch(setAuth(false));
    redirect("/");
  };
  return (
    <>
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        onClick={handleLogout}
      >
        <LogOut className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Logout</span>
      </button>
    </>
  );
}

export default LogoutBtn;
