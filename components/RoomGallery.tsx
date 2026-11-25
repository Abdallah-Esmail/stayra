"use client";

import Image from "next/image";
import { useState } from "react";

type RoomGalleryProps = {
  images: string[];
};

export default function RoomGallery({ images }: RoomGalleryProps) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) return null;

  const hasThumbs = images.length > 1;

  return (
    <div className="flex h-72 gap-3 sm:h-80 lg:h-[26rem]">
      {/* Active photo */}
      <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-gray-100">
        <Image
          key={images[active]}
          src={images[active]}
          alt={`Room photo ${active + 1} of ${images.length}`}
          fill
          priority={active === 0}
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover"
        />
      </div>

      {/* Thumbnails: always beside the photo, 4 visible, scrolls if there are more */}
      {hasThumbs && (
        <div className="grid h-full w-16 shrink-0 auto-rows-[calc((100%_-_2.25rem)/4)] gap-3 overflow-y-auto sm:w-24">
          {images.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActive(index)}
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
