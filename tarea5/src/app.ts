import express, { Application } from "express";
import authRoutes from "./routes/auth.routes";

export function createApp(): Application {
  const app = express();

  app.use(express.json());
  app.use("/auth", authRoutes);

  return app;
}