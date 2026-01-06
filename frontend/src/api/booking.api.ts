import { http } from "./http";

export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export interface Booking {
  _id: string;
  customerName: string;
  email: string;
  bookingDate: string;
  status: BookingStatus;
  createdAt?: string;
  updatedAt?: string;
}

export const getBookings = async (): Promise<Booking[]> => {
  const res = await http.get("/bookings");
  return res.data;
};

export const createBooking = async (data: {
  customerName: string;
  email: string;
  bookingDate: string;
}): Promise<Booking> => {
  const res = await http.post("/bookings", data);
  return res.data;
};

export const updateBookingStatus = async (
  id: string,
  status: Exclude<BookingStatus, "PENDING">
): Promise<Booking> => {
  const res = await http.patch(`/bookings/${id}/status`, { status });
  return res.data;
};
