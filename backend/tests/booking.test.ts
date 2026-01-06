import request from "supertest";
import mongoose from "mongoose";
import { buildApp } from "../src/app";
import { FastifyInstance } from "fastify";

let app: FastifyInstance;
let bookingId: string;

beforeAll(async () => {
  app = await buildApp();

  // 🔑 IMPORTANT: wait until Fastify is fully ready
  await app.ready();
});

afterAll(async () => {
  await mongoose.connection.close();
  await app.close();
});

describe("Booking API", () => {
  it("should create a booking", async () => {
    const response = await request(app.server)
      .post("/api/bookings")
      .set("Content-Type", "application/json")
      .send({
        customerName: "Test User",
        email: "test@test.com",
        bookingDate: "2026-01-10",
      });

    expect(response.status).toBe(201);
    expect(response.body.customerName).toBe("Test User");
    expect(response.body.status).toBe("PENDING");

    bookingId = response.body._id;
    expect(bookingId).toBeDefined();
  }, 10000);

  it("should list all bookings", async () => {
    const response = await request(app.server).get("/api/bookings");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  }, 10000);

  it("should update booking status", async () => {
    const response = await request(app.server)
      .patch(`/api/bookings/${bookingId}/status`)
      .set("Content-Type", "application/json")
      .send({ status: "CONFIRMED" });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("CONFIRMED");
  }, 10000);
});
