type Props = {
  answer: string;
  setAnswer: (value: string) => void;
  sendAnswer: () => void;
};

export default function ChatInput({ answer, setAnswer, sendAnswer }: Props) {
  return (
    <>
      <input
        type="text"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="border p-2 w-full mb-2"
        placeholder="Yes / No / Maybe"
      />
      <button
        onClick={sendAnswer}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Submit
      </button>
    </>
  );
}
