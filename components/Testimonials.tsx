"use client";

import { Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number; // 1–5
}

// Placeholder content: replace with real guest reviews (or an API response).
const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Donald Jackman",
    role: "Business traveler",
    quote:
      "Booking took a minute and check-in was seamless. The room was spotless and the view over the Nile made the whole trip.",
    avatar:
      "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
    rating: 5,
  },
  {
    id: "2",
    name: "Richard Nelson",
    role: "Weekend getaway",
    quote:
      "Friendly staff, great breakfast and a really comfortable suite. We stayed two nights and didn't want to leave.",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    rating: 5,
  },
  {
    id: "3",
    name: "James Washington",
    role: "Family vacation",
    quote:
      "Plenty of space for the kids, and everything we asked for was sorted quickly. We'll definitely book here again.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
    rating: 4,
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="flex gap-0.5"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`h-[18px] w-[18px] ${
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

interface TestimonialsProps {
  testimonials?: Testimonial[];
  className?: string;
}

const Testimonials = ({
  testimonials = DEFAULT_TESTIMONIALS,
  className = "",
}: TestimonialsProps) => {
  return (
    <section className={`py-8 ${className}`}>
      <div className="container mx-auto grid grid-cols-1 gap-6 px-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.1 }}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <Stars rating={t.rating} />

            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
              “{t.quote}”
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
              <Image
                src={t.avatar}
                alt={`${t.name} photo`}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
