"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type RoomGalleryProps = {
  images: string[];
  mainImage: string;
};

export default function RoomGallery({ mainImage, images }: RoomGalleryProps) {
  // Build one list: mainImage first (if it isn't already inside images), no empties/duplicates
  const gallery = useMemo(() => {
    const list = [mainImage, ...(images ?? [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [mainImage, images]);

  const [active, setActive] = useState(() =>
    Math.max(0, gallery.indexOf(mainImage)),
  );
  const [loaded, setLoaded] = useState(false);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = gallery.length;

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      const next = (index + total) % total;
      if (next === active) return;
      setLoaded(false); // restart the fade for the new photo
      setActive(next);
    },
    [active, total],
  );

  const prev = useCallback(() => goTo(active - 1), [goTo, active]);
  const next = useCallback(() => goTo(active + 1), [goTo, active]);

  // Keep the active thumbnail visible inside the scrollable strip
  useEffect(() => {
    thumbRefs.current[active]?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  }, [active]);

  // Keep state valid if the images prop changes
  useEffect(() => {
    if (active > total - 1) setActive(0);
  }, [active, total]);

  if (total === 0) return null;

  const hasThumbs = total > 1;

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasThumbs) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  return (
    <div
      dir="ltr"
      className="flex h-72 gap-3 sm:h-80 lg:h-[26rem]"
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label="Room photos"
    >
      {/* Active photo */}
      <div className="group relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-gray-100">
        <Image
          key={gallery[active]}
          src={gallery[active]}
          alt={`Room photo ${active + 1} of ${total}`}
          fill
          priority={active === 0}
          sizes="(min-width: 1024px) 700px, 100vw"
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {hasThumbs && (
          <>
            {/* Previous / Next arrows */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-gray-900 shadow-md backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-gray-900 shadow-md backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            {/* Counter */}
            <div
              className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur"
              aria-live="polite"
            >
              {active + 1} / {total}
            </div>
          </>
        )}
      </div>

      {/* Thumbnails: always beside the photo, 4 visible, scrolls if there are more */}
      {hasThumbs && (
        <div className="grid h-full w-16 shrink-0 auto-rows-[calc((100%_-_2.25rem)/4)] gap-3 overflow-y-auto sm:w-24">
          {gallery.map((src, index) => (
            <button
              key={`${src}-${index}`}
              ref={(el) => {
                thumbRefs.current[index] = el;
              }}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === active}
              className={`relative cursor-pointer overflow-hidden rounded-lg ring-2 transition focus-visible:outline-none focus-visible:ring-primary ${
                index === active
                  ? "ring-primary"
                  : "opacity-70 ring-transparent hover:opacity-100 hover:ring-primary/40"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
