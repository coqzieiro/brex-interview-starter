import { describe, expect, it } from "vitest";
import { messageBody, messagesQuery } from "../../src/app/schemas/messages";

describe("message validation", () => {
  it("uses the default content and rejects non-string content", () => {
    expect(messageBody.parse({}).content).toBe("Hello World");
    expect(messageBody.safeParse({ content: 3 }).success).toBe(false);
  });

  it("parses pagination and rejects negative or fractional values", () => {
    expect(messagesQuery.parse({ skip: "2", limit: "10" })).toEqual({ skip: 2, limit: 10 });
    expect(messagesQuery.safeParse({ skip: "-1" }).success).toBe(false);
    expect(messagesQuery.safeParse({ limit: "1.5" }).success).toBe(false);
  });
});
