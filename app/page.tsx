"use client";

import useChat from "@/hooks/useChat";
import ChatBox from "@/components/ChatBox";
import ChatInput from "@/components/InputBox";
import Header from "@/components/Header";

export default function Home() {
  const { messages, answer, setAnswer, sendAnswer } = useChat();

  return (
    <main className="p-6 max-w-xl mx-auto">
      <Header />
      <ChatBox messages={messages} />
      <ChatInput
        answer={answer}
        setAnswer={setAnswer}
        sendAnswer={sendAnswer}
      />
    </main>
  );
}
