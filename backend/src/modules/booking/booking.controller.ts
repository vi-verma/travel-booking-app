import { FastifyReply, FastifyRequest } from "fastify";
import { Booking } from "./booking.model";
import { CreateBookingInput, UpdateStatusInput } from "./booking.schema";

export async function createBooking(req: FastifyRequest, reply: FastifyReply) {
  const body = req.body as CreateBookingInput;

  const booking = await Booking.create({
    ...body,
    bookingDate: new Date(body.bookingDate),
  });

  reply.code(201).send(booking);
}

export async function listBookings() {
  return Booking.find().sort({ createdAt: -1 });
}

export async function updateBookingStatus(
  req: FastifyRequest,
  reply: FastifyReply
) {
  const { id } = req.params as { id: string };
  const body = req.body as UpdateStatusInput;

  const booking = await Booking.findByIdAndUpdate(id, body, { new: true });

  if (!booking) {
    return reply.code(404).send({ message: "Booking not found" });
  }

  reply.send(booking);
}

// import { FastifyReply, FastifyRequest } from "fastify";
// import { Booking } from "./booking.model";
// import { CreateBookingInput, UpdateStatusInput } from "./booking.schema";

// export async function createBooking(
//   req: FastifyRequest<{ Body: CreateBookingInput }>,
//   reply: FastifyReply
// ) {
//   const booking = await Booking.create({
//     ...req.body,
//     bookingDate: new Date(req.body.bookingDate),
//   });

//   reply.code(201).send(booking);
// }

// export async function listBookings() {
//   return Booking.find().sort({ createdAt: -1 });
// }

// export async function updateBookingStatus(
//   req: FastifyRequest<{
//     Params: { id: string };
//     Body: UpdateStatusInput;
//   }>,
//   reply: FastifyReply
// ) {
//   const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
//     new: true,
//   });

//   if (!booking) {
//     return reply.code(404).send({ message: "Booking not found" });
//   }

//   reply.send(booking);
// }
