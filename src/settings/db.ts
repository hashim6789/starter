import mongoose from "mongoose";
import { env } from "./envConfigs.js";
import type { Server } from "http";

const connectDB = async (): Promise<void> => {
  await mongoose.connect(env.DATABASE_URL);
  console.log("Connected to MongoDB");
};

const disconnectDB = async (): Promise<void> => {
  await mongoose.disconnect();
};


const shutdown = (server: Server) => {
  server.close(() => {
    void disconnectDB()
      .catch((error: unknown) =>
        console.error("Failed to close MongoDB connection", error)
      )
      .finally(() => process.exit(0));
  });
};

export { connectDB, shutdown}