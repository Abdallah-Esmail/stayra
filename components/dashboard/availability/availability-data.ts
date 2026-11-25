/**
 * Today's room distribution. Definitions (computed by the backend):
 * - available: bookable today — room is switched on (isAvailable) and has no
 *   active booking covering today.
 * - occupied:  a guest is in-house today (checked in, not yet checked out).
 * - reserved:  booked (pending or confirmed) for today but the guest has not
 *              arrived yet, so the room can't be sold again.
 *
 * `available + occupied + reserved === totalRooms`.
 * A "maintenance" bucket is intentionally omitted: the current room model has
 * no maintenance state. Add `maintenance` here (and a segment in the
 * component) if the model gains one.
 */
export interface RoomAvailabilityData {
  totalRooms: number;
  available: number;
  occupied: number;
  reserved: number;
  /** ISO timestamp of the snapshot. */
  updatedAt: string;
}

/** Mock data (matches the Total / Available cards). Swap for an API response. */
export function getMockRoomAvailability(now: Date): RoomAvailabilityData {
  return {
    totalRooms: 120,
    available: 34,
    occupied: 64,
    reserved: 22,
    updatedAt: now.toISOString(),
  };
}
