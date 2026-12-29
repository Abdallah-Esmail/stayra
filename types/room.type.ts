import { PaginationResult } from "./common.types";

export interface Room {
  id: string;
  roomNumber: string;
  type: "single" | "double" | "suite" | "deluxe";
  pricePerNight: number;
  capacity: number;
  status: "available" | "maintenance";
  description: string | null;
  amenities: string[];
  mainImage: string;
  imageUrls: string[];
  createdAt: string;
}

export type CheckAvailableRoomsParams = {
  checkIn: string; // "YYYY-MM-DD"
  checkOut: string; // "YYYY-MM-DD"
  guests: number;
};

export type GetRoomsResponse = {
  results: number;
  paginationResult: PaginationResult;
  data: Room[];
};
