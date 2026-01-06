import { FastifyInstance } from "fastify";
import {
  createBooking,
  listBookings,
  updateBookingStatus,
} from "./booking.controller";
import {
  createBookingJsonSchema,
  updateStatusJsonSchema,
} from "./booking.schema";

export default async function bookingRoutes(app: FastifyInstance) {
  app.post("/", { schema: { body: createBookingJsonSchema } }, createBooking);

  app.get("/", listBookings);

  app.patch(
    "/:id/status",
    { schema: { body: updateStatusJsonSchema } },
    updateBookingStatus
  );
}
