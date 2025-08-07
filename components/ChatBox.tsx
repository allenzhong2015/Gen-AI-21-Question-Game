type Props = {
  messages: string[];
};

export default function ChatBox({ messages }: Props) {
  return (
    <div className="bg-gray-100 p-4 rounded h-64 overflow-y-auto mb-4">
      {messages.map((msg, i) => (
        <p key={i}>{msg}</p>
      ))}
    </div>
  );
}
