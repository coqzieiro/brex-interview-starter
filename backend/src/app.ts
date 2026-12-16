import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const messageBody = z.object({ content: z.string().default("Hello World") });
const uuid = z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
const nonNegativeInteger = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().safe());
const publicMessage = { id: true, content: true, created_at: true } as const;

export function createApp(prisma: PrismaClient) {
  const app = express();
  const origins = (process.env.CORS_ORIGINS ?? "http://localhost:3000,http://127.0.0.1:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(cors({ origin: origins, credentials: true }));
  app.use(express.json());
  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.post("/api/messages", async (req, res, next) => {
    const body = messageBody.safeParse(req.body);
    if (!body.success) {
      res.status(422).json({ detail: body.error.issues });
      return;
    }
    try {
      const now = new Date();
      const message = await prisma.message.create({
        data: { content: body.data.content, created_at: now, updated_at: now },
        select: publicMessage,
      });
      res.json(message);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/messages", async (req, res, next) => {
    const query = z.object({
      skip: nonNegativeInteger.default(0),
      limit: nonNegativeInteger.default(100),
    }).safeParse(req.query);
    if (!query.success) {
      res.status(422).json({ detail: query.error.issues });
      return;
    }
    try {
      const messages = await prisma.message.findMany({
        skip: query.data.skip,
        take: query.data.limit,
        select: publicMessage,
      });
      res.json(messages);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/messages/latest", async (req, res, next) => {
    const query = z.object({ limit: nonNegativeInteger.default(10) }).safeParse(req.query);
    if (!query.success) {
      res.status(422).json({ detail: query.error.issues });
      return;
    }
    try {
      const messages = await prisma.message.findMany({
        take: query.data.limit,
        orderBy: { created_at: "desc" },
        select: publicMessage,
      });
      res.json(messages);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/messages/:id", async (req, res, next) => {
    const id = uuid.safeParse(req.params.id);
    if (!id.success) {
      res.status(422).json({ detail: id.error.issues });
      return;
    }
    try {
      const message = await prisma.message.findUnique({ where: { id: id.data }, select: publicMessage });
      if (!message) {
        res.status(404).json({ detail: "Message not found" });
        return;
      }
      res.json(message);
    } catch (error) {
      next(error);
    }
  });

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
