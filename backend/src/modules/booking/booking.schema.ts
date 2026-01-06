/** JSON Schema for Fastify validation & Swagger */

export const createBookingJsonSchema = {
  type: "object",
  required: ["customerName", "email", "bookingDate"],
  properties: {
    customerName: { type: "string", minLength: 2 },
    email: { type: "string", format: "email" },
    bookingDate: { type: "string" },
  },
};

export const updateStatusJsonSchema = {
  type: "object",
  required: ["status"],
  properties: {
    status: {
      type: "string",
      enum: ["PENDING", "CONFIRMED", "CANCELLED"],
    },
  },
};

/** TypeScript types (used in controller) */
export type CreateBookingInput = {
  customerName: string;
  email: string;
  bookingDate: string;
};

export type UpdateStatusInput = {
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
};
