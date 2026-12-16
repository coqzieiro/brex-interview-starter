type CreateMessageProps = {
  creating: boolean;
  onCreate: () => void;
};

export default function CreateMessage({
  creating,
  onCreate,
}: CreateMessageProps) {
  return (
    <div className="mb-6 rounded-lg bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-xl font-semibold text-gray-900">
        Create Message
      </h2>
      <button
        onClick={onCreate}
        disabled={creating}
        className="rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {creating ? "Creating..." : "Create Hello World Message"}
      </button>
    </div>
  );
}
