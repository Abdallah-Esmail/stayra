// lib/auth.ts
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type Role = "customer" | "hotel_owner" | "admin";

export const getRole = cache(async (): Promise<{ role: Role }> => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/login");

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/getMe`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error("Unable to load your account data");

  const { data } = await res.json();

  if (data.role === "customer") redirect("/login");

  return data.role;
});
