import type { Message } from "../types/message";

type MessageListProps = {
  messages: Message[];
};

export default function MessageList({ messages }: MessageListProps) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-lg">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        Recent Messages
      </h3>
      {messages.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No messages yet</p>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900">{message.content}</p>
                <p className="text-sm text-gray-500">
                  {new Date(message.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
