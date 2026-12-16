import "dotenv/config";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import request from "supertest";
import { createApp } from "../../src/app";

const testUrl = process.env.TEST_DATABASE_URL;
if (!testUrl || !new URL(testUrl).pathname.endsWith("_test")) {
  throw new Error("TEST_DATABASE_URL must point to a dedicated database ending in _test");
}

const prisma = new PrismaClient({ datasources: { db: { url: testUrl } } });
const app = createApp(prisma);
const createdIds: string[] = [];

beforeAll(async () => {
  await prisma.$connect();
});

afterAll(async () => {
  await prisma.message.deleteMany({ where: { id: { in: createdIds } } });
  await prisma.$disconnect();
});

describe("messages API", () => {
  it("creates and retrieves a message", async () => {
    const created = await request(app).post("/api/messages/").send({ content: "Hello World" });
    expect(created.status).toBe(200);
    createdIds.push(created.body.id);
    expect(created.body).toMatchObject({ content: "Hello World" });
    expect(created.body).not.toHaveProperty("updated_at");

    const latest = await request(app).get("/api/messages/latest/?limit=1");
    expect(latest.status).toBe(200);
    expect(latest.body[0].id).toBe(created.body.id);
    const list = await request(app).get("/api/messages/");
    expect(list.status).toBe(200);
    expect(list.body.some((message: { id: string }) => message.id === created.body.id)).toBe(true);
    const retrieved = await request(app).get(`/api/messages/${created.body.id}`);
    expect(retrieved.body).toEqual(created.body);
  });

  it("applies the default content and validates requests", async () => {
    const created = await request(app).post("/api/messages/").send({});
    expect(created.status).toBe(200);
    createdIds.push(created.body.id);
    expect(created.body.content).toBe("Hello World");
    expect((await request(app).post("/api/messages/").send({ content: 3 })).status).toBe(422);
    expect((await request(app).get("/api/messages/latest/?limit=abc")).status).toBe(422);
    expect((await request(app).get("/api/messages/not-a-uuid")).status).toBe(422);
  });

  it("returns 404 for a missing message and does not expose GraphQL", async () => {
    expect((await request(app).get("/api/messages/00000000-0000-0000-0000-000000000000")).status).toBe(404);
    expect((await request(app).get("/graphql")).status).toBe(404);
    expect((await request(app).get("/health")).status).toBe(200);
  });
});
