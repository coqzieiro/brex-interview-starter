import "dotenv/config";
import { createApp } from "./app";
import { prisma } from "./app/database/client";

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
