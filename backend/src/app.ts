import Fastify from "fastify";
import mongoose from "mongoose";
import cors from "@fastify/cors";
import bookingRoutes from "./modules/booking/booking.routes";

export async function buildApp() {
  const app = Fastify({ logger: true });

  await mongoose.connect(process.env.MONGO_URI!);
  app.log.info("MongoDB connected");

  await app.register(cors, {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });

  // ✅ MANUAL BASIC AUTH (NO HANG POSSIBLE)
  app.addHook("onRequest", (req, reply, done) => {
    // Allow CORS preflight
    if (req.method === "OPTIONS") {
      done();
      return;
    }

    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Basic ")) {
      reply
        .code(401)
        .header("WWW-Authenticate", 'Basic realm="secure"')
        .send({ message: "Unauthorized" });
      return; // 🔑 STOP lifecycle
    }

    const decoded = Buffer.from(auth.split(" ")[1], "base64").toString();
    const [username, password] = decoded.split(":");

    if (
      username !== process.env.BASIC_AUTH_USER ||
      password !== process.env.BASIC_AUTH_PASSWORD
    ) {
      reply.code(401).send({ message: "Unauthorized" });
      return; // 🔑 STOP lifecycle
    }

    done(); // ✅ Only call done on SUCCESS
  });

  await app.register(bookingRoutes, {
    prefix: "/api/bookings",
  });

  return app;
}
