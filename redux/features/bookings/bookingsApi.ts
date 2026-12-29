import {
  BookingResponse,
  BookingsListResponse,
  CheckoutSessionResponse,
  CreateBookingBody,
  RoomBookingsResponse,
} from "@/types/bookings.type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const bookingsApi = createApi({
  reducerPath: "bookingsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      const token = Cookies.get("token");

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Bookings"],
  endpoints: (builder) => ({
    getAllBookings: builder.query<
      BookingsListResponse,
      Record<string, unknown> | void
    >({
      query: (params) => ({
        url: "/bookings",
        params: params ?? undefined,
      }),
      providesTags: [{ type: "Bookings", id: "LIST" }],
    }),
    getMyBookings: builder.query<
      BookingsListResponse,
      Record<string, unknown> | void
    >({
      query: (params) => ({
        url: "/users/me/bookings",
        params: params ?? undefined,
      }),
      providesTags: [{ type: "Bookings", id: "MY" }],
    }),

    getBooking: builder.query<BookingResponse, number | string>({
      query: (id) => `/bookings/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Bookings", id }],
    }),

    // Booked / held date ranges of one room (optionally filtered by from & to)
    getRoomBookings: builder.query<
      RoomBookingsResponse,
      { id: number | string; from?: string; to?: string }
    >({
      query: ({ id, ...params }) => ({
        url: `/rooms/${id}/bookings`,
        params,
      }),
      providesTags: (_result, _error, { id }) => [
        { type: "Bookings", id: `ROOM-${id}` },
      ],
    }),

    createBooking: builder.mutation<BookingResponse, CreateBookingBody>({
      query: (body) => ({
        url: "/bookings",
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { roomId }) => [
        { type: "Bookings", id: "LIST" },
        { type: "Bookings", id: "MY" },
        { type: "Bookings", id: `ROOM-${roomId}` },
      ],
    }),

    cancelBooking: builder.mutation<BookingResponse, string>({
      query: (id) => ({
        url: `/bookings/${id}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Bookings", id },
        { type: "Bookings", id: "LIST" },
        { type: "Bookings", id: "MY" },
      ],
    }),

    // Returns { status, session } where session is the Stripe checkout URL
    createCheckoutSession: builder.mutation<
      CheckoutSessionResponse,
      number | string
    >({
      query: (id) => ({
        url: `/bookings/${id}/checkout-session`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetAllBookingsQuery,
  useGetMyBookingsQuery,
  useGetBookingQuery,
  useGetRoomBookingsQuery,
  useCreateBookingMutation,
  useCancelBookingMutation,
  useCreateCheckoutSessionMutation,
} = bookingsApi;
