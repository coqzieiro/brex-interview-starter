import { z } from "zod";

const nonNegativeInteger = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().safe());

export const messageBody = z.object({ content: z.string().default("Hello World") });
export const messageId = z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
export const messagesQuery = z.object({
  skip: nonNegativeInteger.default(0),
  limit: nonNegativeInteger.default(100),
});
export const latestMessagesQuery = z.object({ limit: nonNegativeInteger.default(10) });
