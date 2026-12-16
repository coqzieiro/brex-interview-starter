import type { Message } from "../types/message";

const apiBase = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

export async function requestMessages(
  signal?: AbortSignal,
): Promise<Message[]> {
  const response = await fetch(`${apiBase}/api/messages/latest/?limit=10`, {
    signal,
  });
  if (!response.ok)
    throw new Error(`Failed to load messages (${response.status})`);
  return response.json() as Promise<Message[]>;
}

export async function createMessage(): Promise<void> {
  const response = await fetch(`${apiBase}/api/messages/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: "Hello World" }),
  });
  if (!response.ok)
    throw new Error(`Failed to create message (${response.status})`);
}
