"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";
import { setAuth } from "@/redux/features/auth/authSlice";

export default function AuthInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = Cookies.get("token");
    dispatch(setAuth(Boolean(token)));
  }, [dispatch]);

  return <>{children}</>;
}
