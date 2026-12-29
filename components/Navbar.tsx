"use client";

import { useEffect, useState } from "react";
import { type RootState } from "@/lib/store";
import { CalendarCheck, LogOut, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { setAuth } from "@/redux/features/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
const navLinks = [
  { name: "Home", path: "/" },
  { name: "Rooms", path: "/rooms" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isAuthState = useSelector((state: RootState) => state.auth.isAuth);
  const isAuth = mounted && isAuthState;
  const dispatch = useDispatch();

  const handleLogout = () => {
    Cookies.remove("token");
    dispatch(setAuth(false));
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 left-0 z-50 w-full border-b border-[#E3E8F2] bg-white">
      <div className="container mx-auto flex items-center justify-between px-8 py-4 transition-all duration-500 md:px-16 lg:px-24 xl:px-32">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="Stayra"
            width={150}
            height={47.43}
            priority
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-4 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className="group flex flex-col gap-0.5 text-heading"
            >
              {link.name}
              <div className="h-0.5 w-0 bg-[#003DFC] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop Right */}
        <div className="hidden items-center gap-4 md:flex">
          {isAuth ? (
            <>
              <Link
                href="/myBookings"
                aria-label="My bookings"
                title="My bookings"
                className="rounded-full p-2 text-heading transition hover:bg-gray-100"
              >
                <CalendarCheck size={24} />
              </Link>
              <button
                onClick={handleLogout}
                aria-label="Logout"
                title="Logout"
                className="cursor-pointer rounded-full p-2 text-heading transition hover:bg-gray-100"
              >
                <LogOut size={24} />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="ml-4 rounded-full bg-[#003DFC] px-8 py-2.5 text-white transition-all duration-500 hover:bg-[#002CCC]"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <Menu
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="cursor-pointer text-heading"
            strokeWidth={3}
            size={28}
          />
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 flex h-screen w-full flex-col items-center justify-center gap-6 bg-white text-base font-medium text-heading transition-all duration-500 md:hidden ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <X
            className="absolute top-4 right-4 cursor-pointer text-heading"
            onClick={() => setIsMenuOpen(false)}
            strokeWidth={3}
            size={28}
          />

          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {isAuth ? (
            <>
              <Link
                href="/myBookings"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <CalendarCheck size={22} />
                My Bookings
              </Link>
              <button
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-2"
              >
                <LogOut size={22} />
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-full bg-primary px-8 py-2.5 text-white transition-all duration-500 hover:bg-primary-hover"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
