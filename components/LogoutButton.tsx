"use client";

import { type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { setAuth } from "@/redux/features/auth/authSlice";

export default function LogoutButton({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove("token");
    dispatch(setAuth(false));
    const menu = document.getElementById(
      "mobile-menu",
    ) as HTMLInputElement | null;
    if (menu) menu.checked = false;
    router.replace("/");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      aria-label="Logout"
      title="Logout"
      className={className}
    >
      {children}
    </button>
  );
}
