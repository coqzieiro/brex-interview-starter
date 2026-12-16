import type { PrismaClient } from "@prisma/client";
import type { NextFunction, Request, Response } from "express";
import { createMessageModel } from "../models/messages";
import { latestMessagesQuery, messageBody, messageId, messagesQuery } from "../schemas/messages";

export function createMessagesController(prisma: PrismaClient) {
  const messages = createMessageModel(prisma);

  return {
    async create(req: Request, res: Response, next: NextFunction) {
      const body = messageBody.safeParse(req.body);
      if (!body.success) {
        res.status(422).json({ detail: body.error.issues });
        return;
      }
      try {
        res.json(await messages.create(body.data.content));
      } catch (error) {
        next(error);
      }
    },
    async list(req: Request, res: Response, next: NextFunction) {
      const query = messagesQuery.safeParse(req.query);
      if (!query.success) {
        res.status(422).json({ detail: query.error.issues });
        return;
      }
      try {
        res.json(await messages.list(query.data.skip, query.data.limit));
      } catch (error) {
        next(error);
      }
    },
    async latest(req: Request, res: Response, next: NextFunction) {
      const query = latestMessagesQuery.safeParse(req.query);
      if (!query.success) {
        res.status(422).json({ detail: query.error.issues });
        return;
      }
      try {
        res.json(await messages.latest(query.data.limit));
      } catch (error) {
        next(error);
      }
    },
    async find(req: Request, res: Response, next: NextFunction) {
      const id = messageId.safeParse(req.params.id);
      if (!id.success) {
        res.status(422).json({ detail: id.error.issues });
        return;
      }
      try {
        const message = await messages.find(id.data);
        if (!message) {
          res.status(404).json({ detail: "Message not found" });
          return;
        }
        res.json(message);
      } catch (error) {
        next(error);
      }
    },
  };
}
