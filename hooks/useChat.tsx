import { useState } from "react";

export default function useAIChat() {
  const [messages, setMessages] = useState<string[]>([]);
  const [answer, setAnswer] = useState("");

  const sendAnswer = async () => {
    if (!answer.trim()) return;

    const newMessages = [...messages, `You: ${answer}`];
    setMessages(newMessages);

    const res = await fetch("/api/ask", {
      method: "POST",
      body: JSON.stringify({ history: newMessages }),
    });

    const data = await res.json();
    setMessages([...newMessages, `AI: ${data.question}`]);
    setAnswer("");
  };

  return { messages, answer, setAnswer, sendAnswer };
}
