import express from "express";
import mongoose from "mongoose";

export const appRoutes = express.Router();

appRoutes.get("/health", (_req, res) => {
  const ready = mongoose.connection.readyState === 1;

  res.status(ready ? 200 : 503).json({ db: ready ? "ok" : "disconnected" });
});

