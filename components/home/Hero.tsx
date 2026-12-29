"use client";

import { useState, type SubmitEvent } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { Clock, BedDouble, CalendarDays, Users, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // App Router (not "next/router")
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";

const fieldWrapperClass = "min-w-0";
const fieldLabelClass =
  "flex items-center gap-2 text-sm font-medium text-heading";
const fieldInputClass =
  "mt-2 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-heading shadow-sm outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-4 focus:ring-primary/15";

const MAX_GUESTS = 4;

// Local date -> "YYYY-MM-DD" (avoids the UTC shift of toISOString)
const toISODate = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const addDays = (isoDate: string, days: number) => {
  const [y, m, d] = isoDate.split("-").map(Number);
  return toISODate(new Date(y, m - 1, d + days));
};

function Hero() {
  const { isAuth } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [formError, setFormError] = useState("");

  const today = toISODate(new Date());
  const minCheckOut = checkIn ? addDays(checkIn, 1) : addDays(today, 1);

  const hotelStats = [
    {
      icon: Users,
      title: "Happy Guests",
      value: "2,500+",
    },
    {
      icon: BedDouble,
      title: "Comfortable Rooms",
      value: "120+",
    },
    {
      icon: Clock,
      title: "Front Desk Service",
      value: "24/7",
    },
  ];

  // Handlers
  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    setFormError("");
    // keep check-out valid: it must be after check-in
    if (checkOut && value && checkOut <= value) setCheckOut("");
  };

  const handleSearchAvailableRooms = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const guestsCount = Number(guests);

    if (!checkIn || !checkOut) {
      setFormError("Please choose check-in and check-out dates.");
      return;
    }
    if (checkOut <= checkIn) {
      setFormError("Check-out must be after check-in.");
      return;
    }
    if (
      !Number.isInteger(guestsCount) ||
      guestsCount < 1 ||
      guestsCount > MAX_GUESTS
    ) {
      setFormError(`Persons must be between 1 and ${MAX_GUESTS}.`);
      return;
    }

    setFormError("");

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests: String(guestsCount),
    });

    router.push(`/rooms?${params.toString()}`);
  };

  return (
    <>
      <section className="pt-16 relative overflow-hidden bg-linear-to-b from-primary/5 via-transparent to-transparent">
        <div className="container mx-auto mb-16 flex w-full max-w-7xl flex-col items-center justify-between gap-12 px-8 sm:px-10 md:px-24 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
              <BedDouble size={14} />
              Comfort that feels like home
            </span>

            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-heading sm:text-4xl md:text-5xl">
              {isAuth ? "Welcome Back!" : "Find Your Perfect Stay"}

              <span className="block text-primary">
                {isAuth
                  ? "Start Your Next Vacation."
                  : "Discover and book your stay."}
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-paragraph sm:text-base">
              We provide what you need to enjoy your holiday with family. Time
              to make another memorable moments.
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8"
            >
              {isAuth ? (
                <Link
                  href="/rooms"
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25"
                >
                  Explore Rooms
                </Link>
              ) : (
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25"
                >
                  Get Started
                </Link>
              )}
            </motion.div>

            <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
              {hotelStats.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.5 + index * 0.2,
                      ease: "easeOut",
                    }}
                    className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <Icon size={22} className="text-primary" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-lg font-bold leading-tight text-heading">
                        {item.value}
                      </p>
                      <p className="text-xs text-paragraph">{item.title}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative max-lg:hidden"
          >
            <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-primary/10 blur-3xl" />
            <Image
              src={"/hero-img.png"}
              width={600}
              height={600}
              priority
              alt="Hero Image"
              className="h-auto w-full max-w-150 drop-shadow-xl"
            />
          </motion.div>
        </div>

        <motion.form
          onSubmit={handleSearchAvailableRooms}
          noValidate
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: "easeOut" }}
          className="mx-auto mb-16 grid w-[calc(100%-4rem)] max-w-5xl grid-cols-1 gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl shadow-primary/10 sm:grid-cols-2 md:grid-cols-4 md:items-end"
        >
          <div className={fieldWrapperClass}>
            <label htmlFor="checkIn" className={fieldLabelClass}>
              <CalendarDays size={16} className="text-primary" />
              Check in
            </label>
            <input
              id="checkIn"
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className={fieldInputClass}
            />
          </div>

          <div className={fieldWrapperClass}>
            <label htmlFor="checkOut" className={fieldLabelClass}>
              <CalendarDays size={16} className="text-primary" />
              Check out
            </label>
            <input
              id="checkOut"
              type="date"
              min={minCheckOut}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setFormError("");
              }}
              className={fieldInputClass}
            />
          </div>

          <div className={fieldWrapperClass}>
            <label htmlFor="persons" className={fieldLabelClass}>
              <Users size={16} className="text-primary" />
              Persons
            </label>
            <input
              min={1}
              max={MAX_GUESTS}
              id="persons"
              type="number"
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value);
                setFormError("");
              }}
              className={fieldInputClass}
              placeholder="0"
            />
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 active:scale-[0.99] sm:col-span-2 md:col-span-1 md:w-auto"
          >
            <Search size={16} />
            <span>Search</span>
          </button>

          {formError && (
            <p
              role="alert"
              className="text-sm font-medium text-red-600 sm:col-span-2 md:col-span-4"
            >
              {formError}
            </p>
          )}
        </motion.form>
      </section>
    </>
  );
}

export default Hero;
