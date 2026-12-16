import type { PrismaClient } from "@prisma/client";
import { Router } from "express";
import { createMessagesController } from "../controllers/messages";

export function createMessagesRouter(prisma: PrismaClient) {
  const router = Router();
  const controller = createMessagesController(prisma);

  router.post("/", controller.create);
  router.get("/", controller.list);
  router.get("/latest", controller.latest);
  router.get("/:id", controller.find);
  return router;
}
