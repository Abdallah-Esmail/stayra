import { PaginationResult } from "./common.types";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export type Booking = {
  id: string; // UUID
  userId: string; // UUID
  roomId: string; // UUID
  checkIn: string; // "YYYY-MM-DD"
  checkOut: string; // "YYYY-MM-DD"
  checkedInAt: string | null;
  checkedOutAt: string | null;
  guestsCount: number;
  totalPrice: string;
  status: BookingStatus;
  isPaid: boolean;
  paidAt: string | null;
  paymentIntentId: string | null;
  sessionId: string | null;
  isRefunded: boolean;
  refundedAt: string | null;
  createdAt: string;
};

export type BookingRoom = {
  id: string;
  mainImage: string;
  pricePerNight: string;
  type: string;
  guestsCount: number;
  roomNumber: string;
};

export type BookingWithRoom = Booking & {
  room: BookingRoom;
};

export type BookingsResponse = {
  results: number;
  paginationResult: PaginationResult;
  data: BookingWithRoom[];
};

export type BookingsListResponse = {
  results: number;
  paginationResult: PaginationResult;
  data: Booking[];
};

export type BookingResponse = {
  status: string;
  data: Booking;
};

export type RoomBookingsResponse = {
  status: string;
  results: number;
  data: Pick<Booking, "id" | "checkIn" | "checkOut" | "status">[];
};

export type CheckoutSessionResponse = {
  status: string;
  session: string; // Stripe checkout URL
};

export interface CreateBookingBody {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
}
