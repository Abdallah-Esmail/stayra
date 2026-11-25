"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";

const ROOM_TYPES = [
  "Single room",
  "Double suite",
  "Deluxe suite",
  "Exclusive suite",
  "Family suite",
];
const CATEGORIES = ["Nile view", "City view", "Garden view", "Pool view"];
const AMENITIES = [
  "Free Wi-Fi",
  "Air conditioning",
  "Smart TV",
  "Mini bar",
  "Balcony",
  "Breakfast included",
  "Room service",
  "In-room safe",
];
const MAX_PHOTOS = 4;
const MAX_PHOTO_MB = 5;

interface Photo {
  id: string;
  file: File;
  url: string;
}

interface FormValues {
  name: string;
  roomType: string;
  category: string;
  price: string;
  maxGuests: string;
  description: string;
  amenities: string[];
  isAvailable: boolean;
}

type FormErrors = Partial<
  Record<
    "name" | "roomType" | "category" | "price" | "maxGuests" | "photos",
    string
  >
>;

const initialValues: FormValues = {
  name: "",
  roomType: "",
  category: "",
  price: "",
  maxGuests: "2",
  description: "",
  amenities: [],
  isAvailable: true,
};

const inputClass =
  "h-10 w-full rounded-xl border bg-white px-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20";
const okBorder = "border-slate-200";
const errBorder = "border-red-300 focus:border-red-300 focus:ring-red-600/20";

function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
}

const cardClass =
  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";

const AddRoomPage = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const photosRef = useRef<Photo[]>([]);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);
  // Free the preview URLs when leaving the page.
  useEffect(() => {
    return () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url));
  }, []);

  const setField = <K extends keyof FormValues>(
    key: K,
    value: FormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleAmenity = (amenity: string) =>
    setField(
      "amenities",
      values.amenities.includes(amenity)
        ? values.amenities.filter((a) => a !== amenity)
        : [...values.amenities, amenity],
    );

  const addPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(e.target.files ?? []);
    e.target.value = "";

    let message: string | undefined;
    const accepted: Photo[] = [];
    for (const file of incoming) {
      if (!file.type.startsWith("image/")) {
        message = "Only image files are allowed.";
      } else if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
        message = `Each photo must be under ${MAX_PHOTO_MB} MB.`;
      } else if (photos.length + accepted.length >= MAX_PHOTOS) {
        message = `You can add up to ${MAX_PHOTOS} photos.`;
        break;
      } else {
        accepted.push({
          id: `${file.name}-${file.lastModified}-${accepted.length}`,
          file,
          url: URL.createObjectURL(file),
        });
      }
    }

    if (accepted.length) setPhotos((prev) => [...prev, ...accepted]);
    setErrors((prev) => ({ ...prev, photos: message }));
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((p) => p.id !== id);
    });
    setErrors((prev) => ({ ...prev, photos: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const price = Number(values.price);
    const guests = Number(values.maxGuests);

    if (!values.name.trim()) next.name = "Enter a room name.";
    if (!values.roomType) next.roomType = "Select a room type.";
    if (!values.category) next.category = "Select a category.";
    if (!values.price || !(price > 0))
      next.price = "Enter a price greater than 0.";
    if (!Number.isInteger(guests) || guests < 1 || guests > 10)
      next.maxGuests = "Enter a number from 1 to 10.";
    if (photos.length === 0) next.photos = "Add at least one photo.";
    return next;
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const body = new FormData();
    body.append("name", values.name.trim());
    body.append("roomType", values.roomType);
    body.append("category", values.category);
    body.append("pricePerNight", values.price);
    body.append("maxGuests", values.maxGuests);
    body.append("description", values.description.trim());
    body.append("amenities", JSON.stringify(values.amenities));
    body.append("isAvailable", String(values.isAvailable));
    photos.forEach((p) => body.append("images", p.file));

    // TODO: send `body` to your API (e.g. POST /api/rooms), then redirect to /dashboard/rooms.
    console.log("New room payload", Object.fromEntries(body.entries()));
  };

  const invalid = (key: keyof FormErrors) =>
    errors[key]
      ? { "aria-invalid": true, "aria-describedby": `${key}-error` }
      : {};

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">Add Room</h2>
          <p className="text-sm text-slate-500">
            Fill in the details to add a new room to the hotel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
          {/* Details */}
          <section
            aria-label="Room details"
            className={`${cardClass} space-y-5 lg:col-span-2`}
          >
            <h3 className="text-base font-semibold text-slate-900">
              Room details
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Room name" htmlFor="name" error={errors.name}>
                <input
                  id="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="e.g. Nile View Deluxe"
                  className={`${inputClass} ${errors.name ? errBorder : okBorder}`}
                  {...invalid("name")}
                />
              </Field>

              <Field
                label="Room type"
                htmlFor="roomType"
                error={errors.roomType}
              >
                <select
                  id="roomType"
                  value={values.roomType}
                  onChange={(e) => setField("roomType", e.target.value)}
                  className={`${inputClass} ${errors.roomType ? errBorder : okBorder}`}
                  {...invalid("roomType")}
                >
                  <option value="">Select type</option>
                  {ROOM_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label="Category"
                htmlFor="category"
                error={errors.category}
              >
                <select
                  id="category"
                  value={values.category}
                  onChange={(e) => setField("category", e.target.value)}
                  className={`${inputClass} ${errors.category ? errBorder : okBorder}`}
                  {...invalid("category")}
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                label="Max guests"
                htmlFor="maxGuests"
                error={errors.maxGuests}
              >
                <input
                  id="maxGuests"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={10}
                  value={values.maxGuests}
                  onChange={(e) => setField("maxGuests", e.target.value)}
                  className={`${inputClass} ${errors.maxGuests ? errBorder : okBorder}`}
                  {...invalid("maxGuests")}
                />
              </Field>

              <Field
                label="Price per night"
                htmlFor="price"
                error={errors.price}
              >
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                    $
                  </span>
                  <input
                    id="price"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="1"
                    value={values.price}
                    onChange={(e) => setField("price", e.target.value)}
                    placeholder="0"
                    className={`${inputClass} pl-7 pr-16 tabular-nums ${errors.price ? errBorder : okBorder}`}
                    {...invalid("price")}
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                    / night
                  </span>
                </div>
              </Field>
            </div>

            <Field
              label="Description"
              htmlFor="description"
              hint="Optional. Shown to guests on the booking page."
            >
              <textarea
                id="description"
                rows={4}
                value={values.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="Describe the room, view and what makes it special…"
                className={`${inputClass} h-auto resize-y py-2.5 ${okBorder}`}
              />
            </Field>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-slate-700">
                Amenities
              </legend>
              <div className="flex flex-wrap gap-2">
                {AMENITIES.map((amenity) => (
                  <label key={amenity} className="cursor-pointer">
                    <input
                      type="checkbox"
                      checked={values.amenities.includes(amenity)}
                      onChange={() => toggleAmenity(amenity)}
                      className="peer sr-only"
                    />
                    <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-blue-200 peer-checked:border-blue-200 peer-checked:bg-blue-50 peer-checked:font-medium peer-checked:text-blue-700 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600">
                      {amenity}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          {/* Photos + availability */}
          <div className="space-y-5 sm:space-y-6">
            <section aria-label="Photos" className={cardClass}>
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-slate-900">
                  Photos
                </h3>
                <span className="text-xs tabular-nums text-slate-500">
                  {photos.length}/{MAX_PHOTOS}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {photos.map((photo, i) => (
                  <div
                    key={photo.id}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                  >
                    <Image
                      src={photo.url}
                      alt={`Room photo ${i + 1}`}
                      fill
                      unoptimized
                      sizes="200px"
                      className="object-cover"
                    />
                    {i === 0 && (
                      <span className="absolute left-2 top-2 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-medium text-slate-700 shadow-sm">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      aria-label={`Remove photo ${i + 1}`}
                      className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/70 text-white transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}

                {photos.length < MAX_PHOTOS && (
                  <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 text-slate-500 transition-colors hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-600">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-medium">Add photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={addPhotos}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              {errors.photos ? (
                <p className="mt-3 text-xs text-red-600" role="alert">
                  {errors.photos}
                </p>
              ) : (
                <p className="mt-3 text-xs text-slate-500">
                  Up to {MAX_PHOTOS} images, {MAX_PHOTO_MB} MB each. The first
                  is the cover.
                </p>
              )}
            </section>

            <section aria-label="Availability" className={cardClass}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Available for booking
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Guests can book this room right away.
                  </p>
                </div>
                <label className="relative inline-flex shrink-0 cursor-pointer items-center">
                  <span className="sr-only">Available for booking</span>
                  <input
                    type="checkbox"
                    checked={values.isAvailable}
                    onChange={(e) => setField("isAvailable", e.target.checked)}
                    className="peer sr-only"
                  />
                  <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors duration-200 peer-checked:bg-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2" />
                  <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-5" />
                </label>
              </div>
            </section>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/dashboard/rooms"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50/40 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Save Room
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRoomPage;
