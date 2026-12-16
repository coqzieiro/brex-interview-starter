import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import type { PrismaClient } from "@prisma/client";
import { createMessagesRouter } from "./app/routes/messages";

export function createApp(prisma: PrismaClient) {
  const app = express();
  const origins = (process.env.CORS_ORIGINS ?? "http://localhost:3000,http://127.0.0.1:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(cors({ origin: origins, credentials: true }));
  app.use(express.json());
  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/messages", createMessagesRouter(prisma));

  const handleError: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
    if (error instanceof SyntaxError && "body" in error) {
      res.status(400).json({ detail: "Invalid JSON" });
      return;
    }
    console.error(error);
    res.status(500).json({ detail: "Internal server error" });
  };
  app.use(handleError);
  return app;
}
