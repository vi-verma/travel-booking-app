import mongoose, { Schema, Document } from "mongoose";

export interface BookingDocument extends Document {
  customerName: string;
  email: string;
  bookingDate: Date;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
}

const BookingSchema = new Schema<BookingDocument>(
  {
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    bookingDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "CANCELLED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model<BookingDocument>(
  "Booking",
  BookingSchema
);
