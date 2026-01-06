import dotenv from "dotenv";
import { buildApp } from "./app";

dotenv.config();

async function start() {
  const app = await buildApp();
  const port = Number(process.env.PORT) || 4000;

  // await app.listen({ port });
  // console.log(`🚀 Server running on http://localhost:${port}`);
  try {
    // await app.listen({ port: 4000 });
    await app.listen({
      port: 4000,
      host: "0.0.0.0", // 🔑 REQUIRED FOR DOCKER
    });
    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
