import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const roomsApi = createApi({
  reducerPath: "roomsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/rooms`,
    prepareHeaders: (headers) => {
      const token = Cookies.get("token");

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Rooms"],
  endpoints: (builder) => ({
    getAllRooms: builder.query({
      // params: filters, sort, page, limit ... (the API parses them with qs)
      query: (params) => ({
        url: "/",
        params,
      }),
      providesTags: [{ type: "Rooms", id: "LIST" }],
    }),
    getRoom: builder.query({
      query: (id) => `/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Rooms", id }],
    }),
    // One room: is it free between checkIn and checkOut?
    checkAvailability: builder.query({
      query: ({ id, ...params }) => ({
        url: `/${id}/availability`,
        params,
      }),
    }),
    // All rooms that are free between checkIn and checkOut
    checkAvailableRooms: builder.query({
      query: (params) => ({
        url: "/available",
        params,
      }),
    }),
    createRoom: builder.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Rooms", id: "LIST" }],
    }),
    updateRoom: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Rooms", id },
        { type: "Rooms", id: "LIST" },
      ],
    }),
    deleteRoom: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Rooms", id },
        { type: "Rooms", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllRoomsQuery,
  useGetRoomQuery,
  useCheckAvailabilityQuery,
  useCheckAvailableRoomsQuery,
  useCreateRoomMutation,
  useUpdateRoomMutation,
  useDeleteRoomMutation,
} = roomsApi;
