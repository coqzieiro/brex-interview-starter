import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { createApp } from "./app";

const prisma = new PrismaClient();
const port = Number(process.env.PORT ?? 8000);

async function start() {
  await prisma.$connect();
  createApp(prisma).listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
  });
}

start().catch(async (error: unknown) => {
  console.error("Failed to start API:", error);
  await prisma.$disconnect();
  process.exitCode = 1;
});
