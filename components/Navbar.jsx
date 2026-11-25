"use client";

import React from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function Navbar() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "About", path: "/about" },
  ];

  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav
      className={`stricky top-0 left-0 bg-white border-b border-[#E3E8F2] w-full z-50`}
    >
      <div className="container mx-auto px-8 flex items-center justify-between md:px-16 lg:px-24 xl:px-32 transition-all duration-500 py-4">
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
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.path}
              className={`group flex flex-col gap-0.5 text-heading`}
            >
              {link.name}
              <div
                className={`bg-[#003DFC] h-0.5 w-0 group-hover:w-full transition-all duration-300`}
              />
            </a>
          ))}
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href={"/login"}
            className={`px-8 py-2.5 rounded-full ml-4 transition-all duration-500 bg-[#003DFC] text-white hover:bg-[#002CCC]`}
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <Menu
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`cursor-pointer text-heading`}
            strokeWidth={3}
            size={28}
          />
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-heading transition-all duration-500 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <X
            className="absolute top-4 right-4 cursor-pointer text-heading"
            onClick={() => setIsMenuOpen(false)}
            strokeWidth={3}
            size={28}
          />

          {navLinks.map((link, i) => (
            <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}

          <button className="bg-primary text-white px-8 py-2.5 rounded-full transition-all duration-500 hover:bg-primary-hover">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
