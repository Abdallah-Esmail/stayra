"use client";

import { useCreateBookingMutation } from "@/redux/features/bookings/bookingsApi";
import { Check, Minus, Plus } from "lucide-react";
import { useEffect, useState, type SyntheticEvent } from "react";

type BookingFormProps = {
  id: string;
  pricePerNight: number;
  status: string;
};

const labelClass = "mb-1.5 block text-sm font-medium text-heading";
const inputClass =
  "w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-heading shadow-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";
const stepperBtnClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-heading shadow-sm transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-heading";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toDateString(date: Date) {
  const offset = date.getTimezoneOffset() * 60 * 1000;
  return new Date(date.getTime() - offset).toISOString().split("T")[0];
}

export default function BookingForm({
  id,
  pricePerNight,
  status,
}: BookingFormProps) {
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setToday(toDateString(new Date()));
  }, []);

  const nights =
    checkIn && checkOut
      ? Math.round(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
            MS_PER_DAY,
        )
      : 0;

  const total = nights > 0 ? nights * pricePerNight : 0;
  const canSubmit = status == "available" && nights > 0 && guests >= 1;
  const nightsLabel = nights === 1 ? "night" : "nights";

  function handleCheckIn(value: string) {
    setCheckIn(value);
    setSubmitted(false);
    if (checkOut && value && checkOut <= value) setCheckOut("");
  }

  function changeGuests(next: number) {
    setGuests(Math.max(1, next));
    setSubmitted(false);
  }
  const [createBooking, { isLoading, error }] = useCreateBookingMutation();

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit || isLoading) return;

    try {
      await createBooking({
        roomId: id,
        checkIn,
        checkOut,
        guestsCount: Number(guests),
      }).unwrap();
      setSubmitted(true);
    } catch (err) {
      // `error` from the hook is also set, so you can render it in the UI
      console.error("Booking failed", err);
    }
  }

  return (
    <form
      className="mt-6 space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
      onSubmit={handleSubmit}
    >
      {status !== "available" && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          This room is not available right now.
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor="checkIn" className={labelClass}>
            Check in
          </label>
          <input
            id="checkIn"
            name="checkIn"
            type="date"
            min={today || undefined}
            value={checkIn}
            onChange={(e) => handleCheckIn(e.target.value)}
            required
            disabled={status !== "available"}
            className={inputClass}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor="checkOut" className={labelClass}>
            Check out
          </label>
          <input
            id="checkOut"
            name="checkOut"
            type="date"
            min={checkIn || today || undefined}
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setSubmitted(false);
            }}
            required
            disabled={status !== "available"}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="guests" className={labelClass}>
          Guests
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Decrease guests"
            onClick={() => changeGuests(guests - 1)}
            disabled={status !== "available" || guests <= 1}
            className={stepperBtnClass}
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            value={guests}
            onChange={(e) => changeGuests(Number(e.target.value) || 1)}
            disabled={status !== "available"}
            className={`${inputClass} text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
          />
          <button
            type="button"
            aria-label="Increase guests"
            onClick={() => changeGuests(guests + 1)}
            disabled={status !== "available"}
            className={stepperBtnClass}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {nights > 0 && (
        <div className="rounded-xl bg-primary/5 p-4 text-sm text-heading/80">
          <div className="flex justify-between">
            <span>
              ${pricePerNight} × {nights} {nightsLabel}
            </span>
            <span>${total}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-primary/15 pt-3 text-base font-semibold text-heading">
            <span>Total</span>
            <span className="text-lg text-primary">${total}</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
      >
        {status === "available" ? "Book now" : "Not available"}
      </button>

      {submitted && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl bg-green-50 px-3.5 py-2.5 text-sm text-green-700"
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          Booking request saved for {nights} {nightsLabel}.
        </p>
      )}
    </form>
  );
}
