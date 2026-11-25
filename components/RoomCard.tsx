"use client";

import { ImageOff } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

interface Hotel {
  name: string;
  [key: string]: unknown;
}

export interface Room {
  _id: string;
  hotel?: Hotel;
  roomType: string;
  pricePerNight: number;
  description?: string;
  amenities?: string[];
  images?: string[];
  isAvailable: boolean;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

interface RoomCardProps {
  room: Room;
  className?: string;
}

const MAX_AMENITIES = 3;

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const RoomCard = ({ room, className = "" }: RoomCardProps) => {
  const {
    _id,
    hotel,
    roomType,
    pricePerNight,
    description,
    amenities = [],
    images = [],
    isAvailable,
  } = room;

  const cover = images[0];
  const visibleAmenities = amenities.slice(0, MAX_AMENITIES);
  const extraAmenities = amenities.length - visibleAmenities.length;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-900/10 ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        {cover ? (
          <Image
            src={cover}
            alt={`${roomType} photo`}
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-300">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
          </div>
        )}

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur">
          <span
            className={`h-1.5 w-1.5 rounded-full ${isAvailable ? "bg-emerald-500" : "bg-slate-400"}`}
            aria-hidden="true"
          />
          {isAvailable ? "Available" : "Unavailable"}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {hotel?.name && (
          <p className="text-xs font-medium text-slate-500">{hotel.name}</p>
        )}
        <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">
          {roomType}
        </h3>

        {description && (
          <p className="mt-2 line-clamp-2 text-sm text-slate-500">
            {description}
          </p>
        )}

        {visibleAmenities.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {visibleAmenities.map((amenity) => (
              <li
                key={amenity}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
              >
                {amenity}
              </li>
            ))}
            {extraAmenities > 0 && (
              <li className="rounded-full bg-slate-100 px-2.5 py-1 text-xs tabular-nums text-slate-500">
                +{extraAmenities}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p>
            <span className="text-xl font-semibold tabular-nums text-slate-900">
              {priceFormatter.format(pricePerNight)}
            </span>
            <span className="ml-1 text-xs text-slate-500">/ night</span>
          </p>

          <Link
            href={`/rooms/${_id}`}
            className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Show Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default RoomCard;
