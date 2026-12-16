import type { PrismaClient } from "@prisma/client";

const publicMessage = { id: true, content: true, created_at: true } as const;

export function createMessageModel(prisma: PrismaClient) {
  return {
    create(content: string) {
      const now = new Date();
      return prisma.message.create({
        data: { content, created_at: now, updated_at: now },
        select: publicMessage,
      });
    },
    list(skip: number, limit: number) {
      return prisma.message.findMany({ skip, take: limit, select: publicMessage });
    },
    latest(limit: number) {
      return prisma.message.findMany({
        take: limit,
        orderBy: { created_at: "desc" },
        select: publicMessage,
      });
    },
    find(id: string) {
      return prisma.message.findUnique({ where: { id }, select: publicMessage });
    },
  };
}
