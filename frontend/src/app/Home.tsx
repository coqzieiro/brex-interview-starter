import { useEffect, useState } from "react";

import CreateMessage from "../components/CreateMessage";
import MessageList from "../components/MessageList";
import {
  createMessage as createMessageRequest,
  requestMessages,
} from "../services/messages";
import type { Message } from "../types/message";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestMessages(controller.signal)
      .then(setMessages)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setNotice({
            type: "error",
            text:
              error instanceof Error
                ? error.message
                : "Failed to load messages",
          });
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function createMessage() {
    setCreating(true);
    setNotice(null);
    try {
      await createMessageRequest();
      setMessages(await requestMessages());
      setNotice({ type: "success", text: "Message created successfully!" });
    } catch (error: unknown) {
      setNotice({
        type: "error",
        text:
          error instanceof Error ? error.message : "Failed to create message",
      });
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Brex Interview Playground
          </h1>
          <p className="text-gray-600">Let&apos;s start hacking!</p>
        </div>
        <CreateMessage
          creating={creating}
          onCreate={() => void createMessage()}
        />
        {notice && (
          <div
            role="status"
            className={`mb-6 rounded-md border p-4 ${
              notice.type === "success"
                ? "border-green-400 bg-green-100 text-green-700"
                : "border-red-400 bg-red-100 text-red-700"
            }`}
          >
            {notice.text}
          </div>
        )}
        <MessageList messages={messages} />
      </div>
    </div>
  );
}
